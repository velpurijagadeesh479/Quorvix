package com.quorvix.content.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AuthorCreateRequest {
    @NotBlank
    private String name;
    private String bio;
    private String email;
}
