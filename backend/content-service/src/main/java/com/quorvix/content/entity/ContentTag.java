package com.quorvix.content.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "content_tags")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContentTag {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "content_id", nullable = false)
    @ToString.Exclude
    private ContentItem contentItem;

    @Column(nullable = false, length = 100)
    private String tag;
}
