package com.quorvix.access.controller;
import com.quorvix.access.dto.AccessVerifyRequest;
import com.quorvix.access.dto.AccessVerifyResponse;
import com.quorvix.access.service.AccessVerificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/internal/access")
@RequiredArgsConstructor
public class InternalAccessController {
    private final AccessVerificationService service;

    @PostMapping("/verify")
    public AccessVerifyResponse verifyAccess(@RequestBody AccessVerifyRequest request) {
        return service.verifyAccess(request);
    }
}