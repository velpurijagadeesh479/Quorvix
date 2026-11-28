package com.quorvix.gateway.security;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.client.ServiceInstance;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import reactor.util.retry.Retry;

import java.math.BigInteger;
import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.spec.RSAPublicKeySpec;
import java.time.Duration;
import java.util.Base64;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

@Slf4j
@Service
public class JwksClient {

    private final WebClient.Builder webClientBuilder;
    private final DiscoveryClient discoveryClient;
    private final ObjectMapper objectMapper;
    private final AtomicReference<PublicKey> cachedPublicKey = new AtomicReference<>();

    public JwksClient(WebClient.Builder webClientBuilder, DiscoveryClient discoveryClient, ObjectMapper objectMapper) {
        this.webClientBuilder = webClientBuilder;
        this.discoveryClient = discoveryClient;
        this.objectMapper = objectMapper;
    }

    public Mono<PublicKey> getPublicKey() {
        PublicKey key = cachedPublicKey.get();
        if (key != null) {
            return Mono.just(key);
        }
        return fetchPublicKey()
                .doOnNext(cachedPublicKey::set);
    }

    @Scheduled(fixedRate = 86400000) // 24 hours
    public void refreshKeys() {
        log.info("Refreshing JWKS from auth-service...");
        fetchPublicKey()
                .doOnNext(key -> {
                    cachedPublicKey.set(key);
                    log.info("Successfully refreshed RSA public key from JWKS");
                })
                .doOnError(e -> log.error("Failed to refresh JWKS", e))
                .subscribe();
    }

    private Mono<PublicKey> fetchPublicKey() {
        return Mono.defer(() -> {
            List<ServiceInstance> instances = discoveryClient.getInstances("auth-service");
            String targetUri = "http://localhost:8081/api/auth/.well-known/jwks.json";
            if (!instances.isEmpty()) {
                ServiceInstance instance = instances.get(0);
                targetUri = instance.getUri().toString() + "/api/auth/.well-known/jwks.json";
            }
            
            return webClientBuilder.build()
                    .get()
                    .uri(targetUri)
                    .retrieve()
                    .bodyToMono(String.class)
                    .map(this::parseJwks)
                    .retryWhen(Retry.backoff(5, Duration.ofSeconds(2))
                            .filter(throwable -> throwable instanceof IllegalStateException || throwable instanceof org.springframework.web.reactive.function.client.WebClientException)
                            .doBeforeRetry(retrySignal -> log.warn("Retrying fetchPublicKey. Attempt {}", retrySignal.totalRetries() + 1)));
        });
    }

    private PublicKey parseJwks(String jwksJson) {
        try {
            JsonNode root = objectMapper.readTree(jwksJson);
            JsonNode keys = root.path("keys");
            if (keys.isArray() && !keys.isEmpty()) {
                JsonNode keyNode = keys.get(0);
                String n = keyNode.path("n").asText();
                String e = keyNode.path("e").asText();

                byte[] nBytes = Base64.getUrlDecoder().decode(n);
                byte[] eBytes = Base64.getUrlDecoder().decode(e);

                BigInteger modulus = new BigInteger(1, nBytes);
                BigInteger exponent = new BigInteger(1, eBytes);

                RSAPublicKeySpec spec = new RSAPublicKeySpec(modulus, exponent);
                KeyFactory factory = KeyFactory.getInstance("RSA");
                return factory.generatePublic(spec);
            }
            throw new IllegalArgumentException("Invalid JWKS format: missing keys");
        } catch (Exception ex) {
            log.error("Failed to parse JWKS: {}", ex.getMessage());
            throw new RuntimeException("Could not parse JWKS", ex);
        }
    }
}
