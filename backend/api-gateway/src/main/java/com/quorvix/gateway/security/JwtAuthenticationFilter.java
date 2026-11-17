package com.quorvix.gateway.security;

import com.quorvix.gateway.config.GatewayProperties;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

    private final JwksClient jwksClient;
    private final GatewayProperties gatewayProperties;
    private final AntPathMatcher pathMatcher = new AntPathMatcher();

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();
        String path = request.getPath().value();

        if (isPublicRoute(path, request.getMethod().name())) {
            return chain.filter(exchange);
        }

        String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return chain.filter(exchange);
        }

        String token = authHeader.substring(7);

        return jwksClient.getPublicKey()
                .flatMap(publicKey -> {
                    try {
                        Claims claims = Jwts.parser()
                                .verifyWith(publicKey)
                                .build()
                                .parseSignedClaims(token)
                                .getPayload();

                        String userId = claims.getSubject();
                        String email = claims.get("email", String.class);
                        List<?> rolesList = claims.get("roles", List.class);
                        String roles = rolesList != null ? String.join(",", (List<String>) rolesList) : "";

                        ServerHttpRequest modifiedRequest = exchange.getRequest().mutate()
                                .header("X-User-Id", userId)
                                .header("X-User-Email", email)
                                .header("X-User-Roles", roles)
                                .build();

                        return chain.filter(exchange.mutate().request(modifiedRequest).build());

                    } catch (Exception e) {
                        log.error("JWT validation failed: {}", e.getMessage());
                        return onError(exchange, "Invalid or expired token");
                    }
                })
                .onErrorResume(e -> {
                    log.error("Failed to retrieve public key: {}", e.getMessage());
                    return onServiceUnavailable(exchange);
                });
    }

    private boolean isPublicRoute(String path, String method) {
        if (gatewayProperties.getJwt().getPublicRoutes() != null) {
            for (String route : gatewayProperties.getJwt().getPublicRoutes()) {
                if (pathMatcher.match(route + "/**", path) || pathMatcher.match(route, path)) {
                    return true;
                }
            }
        }
        if ("GET".equalsIgnoreCase(method) && gatewayProperties.getJwt().getPublicGetRoutes() != null) {
            for (String route : gatewayProperties.getJwt().getPublicGetRoutes()) {
                if (pathMatcher.match(route + "/**", path) || pathMatcher.match(route, path)) {
                    return true;
                }
            }
        }
        return false;
    }

    private Mono<Void> onError(ServerWebExchange exchange, String err) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(HttpStatus.UNAUTHORIZED);
        return response.setComplete();
    }

    private Mono<Void> onServiceUnavailable(ServerWebExchange exchange) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(HttpStatus.SERVICE_UNAVAILABLE);
        return response.setComplete();
    }

    @Override
    public int getOrder() {
        return -1; // Run before regular routing
    }
}
