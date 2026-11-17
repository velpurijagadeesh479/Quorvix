package com.quorvix.content.dto;

import com.quorvix.content.enums.AccessTier;
import com.quorvix.content.enums.ContentType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContentItemSummaryDto {
    private Long id;
    private String title;
    private String author;
    private String category;
    private String summary;
    private String body;
    private String pdfData;
    private String pdfName;
    private String status;
    private java.time.LocalDateTime createdAt;
    private String slug;
    private ContentType contentType;
    private String coverImagePath;
    private AccessTier accessTier;
    private List<String> authorNames;
    private Boolean featured;
}
