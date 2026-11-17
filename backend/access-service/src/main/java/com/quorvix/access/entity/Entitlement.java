package com.quorvix.access.entity;
import com.quorvix.access.enums.EntitlementSource;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "entitlements")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Entitlement {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "user_id")
    private Long userId;
    @Column(name = "content_item_id")
    private Long contentItemId;
    @Enumerated(EnumType.STRING)
    @Column(name = "granted_by")
    private EntitlementSource grantedBy;
    @Column(name = "view_only")
    private Boolean viewOnly;
    @Column(name = "download_allowed")
    private Boolean downloadAllowed;
    @Column(name = "watermark_required")
    private Boolean watermarkRequired;
    @Column(name = "valid_from")
    private LocalDateTime validFrom;
    @Column(name = "valid_until")
    private LocalDateTime validUntil;
    private Boolean revoked;
    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;
}