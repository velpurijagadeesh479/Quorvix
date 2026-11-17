package com.quorvix.access.controller;
import com.quorvix.access.dto.SubscribeRequest;
import com.quorvix.access.dto.UserSubscriptionDto;
import com.quorvix.access.service.SubscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/access/subscriptions")
@RequiredArgsConstructor
public class SubscriptionController {
    private final SubscriptionService service;

    @PostMapping("/subscribe")
    public UserSubscriptionDto subscribe(@RequestBody SubscribeRequest request) {
        return service.subscribe(request.getUserId(), request.getPlanSlug());
    }

    @GetMapping("/me")
    public UserSubscriptionDto getUserSubscription(@RequestParam Long userId) {
        return service.getUserSubscription(userId);
    }

    @PostMapping("/cancel")
    public void cancelSubscription(@RequestParam Long userId) {
        service.cancelSubscription(userId);
    }
}