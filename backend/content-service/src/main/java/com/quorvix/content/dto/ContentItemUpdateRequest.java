package com.quorvix.content.dto;

import com.quorvix.content.enums.AccessTier;
import com.quorvix.content.enums.ContentType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class ContentItemUpdateRequest {
    @NotBlank
    private String title;
    private String author;
    private String category;
    private String summary;
    private String body;
    private String pdfData;
    private String pdfName;
    private String status;
    private String description;
    private ContentType contentType;
    private String isbn;
    private String issn;
    private String publisher;
    private LocalDate publicationDate;
    private String language;
    private Integer pageCount;
    private AccessTier accessTier;
    private Boolean viewOnly;
    private Boolean watermarkRequired;

    private List<Long> authorIds;
    private List<Long> categoryIds;
    private List<String> tags;
}
