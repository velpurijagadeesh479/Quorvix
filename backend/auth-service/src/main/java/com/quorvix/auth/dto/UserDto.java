package com.quorvix.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDto {
    private Long id;
    private String name;
    private String email;
    private String password;
    private String plan;
    private Boolean isAdmin;
    private String role;
    private String status;
    private String memberSince;
    private String firstName;
    private String lastName;
    private Set<String> roles;
    private Boolean enabled;
    private Boolean emailVerified;
    private LocalDateTime createdAt;
}
