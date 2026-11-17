package com.quorvix.content.dto;

import com.quorvix.content.enums.AccessTier;
import com.quorvix.content.enums.ContentType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContentItemDto {
    private Long id;
    private String title;
    private String author;
    private String category;
    private String summary;
    private String body;
    private String pdfData;
    private String pdfName;
    private String status;
    private String slug;
    private String description;
    private ContentType contentType;
    private String isbn;
    private String issn;
    private String publisher;
    private LocalDate publicationDate;
    private String language;
    private Integer pageCount;
    private String coverImagePath;
    private AccessTier accessTier;
    private Boolean viewOnly;
    private Boolean watermarkRequired;
    private Boolean featured;
    private Boolean published;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    private List<String> authorNames;
    private List<String> categoryNames;
    private List<String> tags;
}
