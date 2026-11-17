package com.quorvix.access.controller;
import com.quorvix.access.dto.EntitlementCreateRequest;
import com.quorvix.access.dto.EntitlementDto;
import com.quorvix.access.service.EntitlementService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/access/entitlements")
@RequiredArgsConstructor
public class EntitlementController {
    private final EntitlementService service;

    @PostMapping
    public EntitlementDto grantEntitlement(@RequestBody EntitlementCreateRequest request) {
        return service.grantEntitlement(request);
    }

    @DeleteMapping("/{id}")
    public void revokeEntitlement(@PathVariable Long id) {
        service.revokeEntitlement(id);
    }

    @GetMapping("/user/{userId}")
    public List<EntitlementDto> getUserEntitlements(@PathVariable Long userId) {
        return service.getUserEntitlements(userId);
    }
}