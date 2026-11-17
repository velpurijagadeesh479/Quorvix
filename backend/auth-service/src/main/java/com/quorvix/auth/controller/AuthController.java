package com.quorvix.auth.controller;

import com.quorvix.auth.config.JwtKeyProvider;
import com.quorvix.auth.dto.AuthResponse;
import com.quorvix.auth.dto.LoginRequest;
import com.quorvix.auth.dto.RefreshRequest;
import com.quorvix.auth.dto.RegisterRequest;
import com.quorvix.auth.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.interfaces.RSAPublicKey;
import java.util.Base64;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final JwtKeyProvider jwtKeyProvider;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return new ResponseEntity<>(authService.register(request), HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refreshToken(@Valid @RequestBody RefreshRequest request) {
        return ResponseEntity.ok(authService.refreshToken(request));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@Valid @RequestBody RefreshRequest request) {
        authService.logout(request);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/validate")
    public ResponseEntity<Void> validateToken() {
        // Validation logic typically happens at API Gateway or filter, returning OK here as placeholder
        return ResponseEntity.ok().build();
    }

    @GetMapping("/.well-known/jwks.json")
    public ResponseEntity<Map<String, Object>> getJwks() {
        RSAPublicKey publicKey = (RSAPublicKey) jwtKeyProvider.getKeyPair().getPublic();
        
        Map<String, Object> jwk = Map.of(
            "kty", "RSA",
            "e", Base64.getUrlEncoder().withoutPadding().encodeToString(publicKey.getPublicExponent().toByteArray()),
            "n", Base64.getUrlEncoder().withoutPadding().encodeToString(publicKey.getModulus().toByteArray()),
            "alg", "RS256",
            "use", "sig"
        );
        
        return ResponseEntity.ok(Map.of("keys", java.util.List.of(jwk)));
    }
}
