package com.quorvix.access.dto;
import lombok.Data;

@Data
public class SubscribeRequest {
    private Long userId;
    private String planSlug;
}