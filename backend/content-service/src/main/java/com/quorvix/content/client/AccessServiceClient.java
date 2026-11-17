package com.quorvix.content.client;

import com.quorvix.content.dto.AccessVerifyResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.Map;

@Service
public class AccessServiceClient {

    private final WebClient webClient;

    public AccessServiceClient(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.baseUrl("http://access-service").build();
    }

    public Mono<AccessVerifyResponse> verifyAccess(Long userId, Long contentItemId, String requiredTier,
                                                    String ipAddress, String userAgent) {
        Map<String, Object> body = new java.util.HashMap<>();
        body.put("userId", userId);
        body.put("contentItemId", contentItemId);
        body.put("requiredTier", requiredTier);
        if (ipAddress != null) body.put("ipAddress", ipAddress);
        if (userAgent != null) body.put("userAgent", userAgent);
        return webClient.post()
                .uri("/internal/access/verify")
                .bodyValue(body)
                .retrieve()
                .bodyToMono(AccessVerifyResponse.class);
    }
}
