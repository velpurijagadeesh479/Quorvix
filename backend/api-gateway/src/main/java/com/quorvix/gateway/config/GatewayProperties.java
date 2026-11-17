package com.quorvix.gateway.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@Data
@ConfigurationProperties(prefix = "gateway")
public class GatewayProperties {
    private JwtProperties jwt = new JwtProperties();
    private RateLimitProperties rateLimit = new RateLimitProperties();

    @Data
    public static class JwtProperties {
        private List<String> publicRoutes;
        private List<String> publicGetRoutes;
    }

    @Data
    public static class RateLimitProperties {
        private Limit login = new Limit();
        private Limit register = new Limit();
        private Limit captcha = new Limit();

        @Data
        public static class Limit {
            private int maxRequests;
            private int windowSeconds;
        }
    }
}
