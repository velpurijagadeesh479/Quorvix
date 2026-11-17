package com.quorvix.content.entity;

import com.quorvix.content.enums.AccessTier;
import com.quorvix.content.enums.ContentType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "content_items")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContentItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 500)
    private String title;

    @Column(length = 255)
    private String author;

    @Column(length = 255)
    private String category;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String body;

    @Lob
    @Column(name = "pdf_data", columnDefinition = "LONGTEXT")
    private String pdfData;

    @Column(name = "pdf_name", length = 500)
    private String pdfName;

    @Column(length = 50)
    @Builder.Default
    private String status = "Published";

    @Column(nullable = false, unique = true, length = 500)
    private String slug;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "content_type")
    @Builder.Default
    private ContentType contentType = ContentType.BOOK;

    @Column(length = 20)
    private String isbn;

    @Column(length = 20)
    private String issn;

    @Column(length = 200)
    private String publisher;

    @Column(name = "publication_date")
    private LocalDate publicationDate;

    @Column(length = 10)
    @Builder.Default
    private String language = "en";

    @Column(name = "page_count")
    private Integer pageCount;

    @Column(name = "cover_image_path", length = 500)
    private String coverImagePath;

    @Enumerated(EnumType.STRING)
    @Column(name = "access_tier")
    @Builder.Default
    private AccessTier accessTier = AccessTier.SUBSCRIBER;

    @Column(name = "view_only")
    @Builder.Default
    private Boolean viewOnly = true;

    @Column(name = "watermark_required")
    @Builder.Default
    private Boolean watermarkRequired = false;

    @Builder.Default
    private Boolean featured = false;

    @Builder.Default
    private Boolean published = false;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @ManyToMany
    @JoinTable(
        name = "content_authors",
        joinColumns = @JoinColumn(name = "content_id"),
        inverseJoinColumns = @JoinColumn(name = "author_id")
    )
    @ToString.Exclude
    @Builder.Default
    private Set<Author> authors = new HashSet<>();

    @ManyToMany
    @JoinTable(
        name = "content_categories",
        joinColumns = @JoinColumn(name = "content_id"),
        inverseJoinColumns = @JoinColumn(name = "category_id")
    )
    @ToString.Exclude
    @Builder.Default
    private Set<Category> categories = new HashSet<>();

    @OneToMany(mappedBy = "contentItem", cascade = CascadeType.ALL, orphanRemoval = true)
    @ToString.Exclude
    @Builder.Default
    private Set<ContentFile> files = new HashSet<>();

    @OneToMany(mappedBy = "contentItem", cascade = CascadeType.ALL, orphanRemoval = true)
    @ToString.Exclude
    @Builder.Default
    private Set<ContentTag> tags = new HashSet<>();
}
