package com.quorvix.usage.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "platform_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlatformSettings {

    @Id
    private Long id;

    @Column(nullable = false)
    private String platformName;

    @Column(nullable = false)
    private String supportEmail;

    @Column(nullable = false)
    private Boolean maintenance;
}
