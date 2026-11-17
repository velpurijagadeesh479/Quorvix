package com.quorvix.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterRequest {
    
    @NotBlank
    @Email
    private String email;

    private String name;

    private String password;

    private String firstName;

    private String lastName;

    private String plan;

    private String captchaId;

    private String captchaAnswer;
}
