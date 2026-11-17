package com.quorvix.gateway.filter;

import com.quorvix.gateway.config.GatewayProperties;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Slf4j
@Component
@RequiredArgsConstructor
public class RateLimitFilter implements GlobalFilter, Ordered {

    private final GatewayProperties gatewayProperties;
    private final Map<String, RequestData> requestCounts = new ConcurrentHashMap<>();

    private static class RequestData {
        AtomicInteger count = new AtomicInteger(0);
        long windowStart = Instant.now().getEpochSecond();
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getPath().value();

        String clientIp = request.getRemoteAddress() != null ? request.getRemoteAddress().getAddress().getHostAddress() : "unknown";

        GatewayProperties.RateLimitProperties.Limit limit = getLimitForPath(path);
        
        if (limit != null) {
            String key = path + ":" + clientIp;
            RequestData data = requestCounts.computeIfAbsent(key, k -> new RequestData());
            
            long now = Instant.now().getEpochSecond();
            if (now - data.windowStart > limit.getWindowSeconds()) {
                data.count.set(1);
                data.windowStart = now;
            } else {
                if (data.count.incrementAndGet() > limit.getMaxRequests()) {
                    log.warn("Rate limit exceeded for IP {} on path {}", clientIp, path);
                    ServerHttpResponse response = exchange.getResponse();
                    response.setStatusCode(HttpStatus.TOO_MANY_REQUESTS);
                    return response.setComplete();
                }
            }
        }

        return chain.filter(exchange);
    }

    private GatewayProperties.RateLimitProperties.Limit getLimitForPath(String path) {
        if (path.startsWith("/api/auth/login")) {
            return gatewayProperties.getRateLimit().getLogin();
        } else if (path.startsWith("/api/auth/register")) {
            return gatewayProperties.getRateLimit().getRegister();
        } else if (path.startsWith("/api/auth/captcha/generate")) {
            return gatewayProperties.getRateLimit().getCaptcha();
        }
        return null;
    }

    @Override
    public int getOrder() {
        return -2; // Run before JWT filter
    }
}
