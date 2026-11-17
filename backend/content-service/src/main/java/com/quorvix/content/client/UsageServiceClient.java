package com.quorvix.content.client;

import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import java.util.Map;
import org.springframework.scheduling.annotation.Async;

@Service
public class UsageServiceClient {

    private final WebClient webClient;

    public UsageServiceClient(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.baseUrl("http://usage-service").build();
    }

    @Async
    public void logUsage(Long userId, String userEmail, Long contentId) {
        webClient.post()
                .uri("/api/usage/sessions/log")
                .bodyValue(Map.of(
                        "userId", userId,
                        "userEmail", userEmail,
                        "contentId", contentId,
                        "eventType", "READ"
                ))
                .retrieve()
                .bodyToMono(Void.class)
                .subscribe(); // Fire and forget
    }
}
