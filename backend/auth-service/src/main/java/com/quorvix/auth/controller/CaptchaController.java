package com.quorvix.auth.controller;

import com.quorvix.auth.dto.CaptchaResponse;
import com.quorvix.auth.service.CaptchaService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth/captcha")
@RequiredArgsConstructor
public class CaptchaController {

    private final CaptchaService captchaService;

    @GetMapping("/generate")
    public ResponseEntity<CaptchaResponse> generateCaptcha(HttpServletRequest request) {
        String ipAddress = request.getRemoteAddr();
        // Typically check headers for X-Forwarded-For if behind a proxy
        String forwardedFor = request.getHeader("X-Forwarded-For");
        if (forwardedFor != null && !forwardedFor.isEmpty()) {
            ipAddress = forwardedFor.split(",")[0];
        }
        return ResponseEntity.ok(captchaService.generateChallenge(ipAddress));
    }
}
