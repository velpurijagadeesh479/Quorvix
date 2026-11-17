package com.quorvix.access.entity;
import com.quorvix.access.enums.AccessAction;
import com.quorvix.access.enums.AccessResult;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "access_logs")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class AccessLog {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "user_id")
    private Long userId;
    @Column(name = "content_item_id")
    private Long contentItemId;
    @Enumerated(EnumType.STRING)
    private AccessAction action;
    @Column(name = "ip_address")
    private String ipAddress;
    @Column(name = "user_agent")
    private String userAgent;
    @Column(name = "device_fingerprint")
    private String deviceFingerprint;
    @Enumerated(EnumType.STRING)
    private AccessResult result;
    @Column(name = "denial_reason")
    private String denialReason;
    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;
}