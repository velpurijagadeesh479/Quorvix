package com.quorvix.content.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CategoryCreateRequest {
    @NotBlank
    private String name;
    private String slug;
    private String description;
    private Long parentId;
}
