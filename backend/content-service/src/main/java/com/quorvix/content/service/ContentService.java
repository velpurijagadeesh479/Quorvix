package com.quorvix.content.service;

import com.quorvix.content.dto.*;
import com.quorvix.content.entity.Author;
import com.quorvix.content.entity.Category;
import com.quorvix.content.entity.ContentItem;
import com.quorvix.content.entity.ContentTag;
import com.quorvix.content.enums.ContentType;
import com.quorvix.content.exception.ContentNotFoundException;
import com.quorvix.content.exception.FileStorageException;
import com.quorvix.content.repository.AuthorRepository;
import com.quorvix.content.repository.CategoryRepository;
import com.quorvix.content.repository.ContentItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContentService {
    private final ContentItemRepository contentItemRepository;
    private final AuthorRepository authorRepository;
    private final CategoryRepository categoryRepository;

    @Value("${content.storage.covers-path}")
    private String coversPath;

    public ContentItemDto getContentById(Long id) {
        return contentItemRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new ContentNotFoundException("Content item not found"));
    }

    public ContentItemDto getContentBySlug(String slug) {
        return contentItemRepository.findBySlug(slug).map(this::mapToDto)
                .orElseThrow(() -> new ContentNotFoundException("Content item not found"));
    }

    @Transactional
    public ContentItemDto createContent(ContentItemCreateRequest request) {
        Set<Author> authors = new HashSet<>();
        if (request.getAuthorIds() != null) {
            authors.addAll(authorRepository.findAllById(request.getAuthorIds()));
        }

        Set<Category> categories = new HashSet<>();
        if (request.getCategoryIds() != null) {
            categories.addAll(categoryRepository.findAllById(request.getCategoryIds()));
        }

        String status = request.getStatus() != null ? request.getStatus() : "Published";
        boolean isPublished = "Published".equalsIgnoreCase(status);

        ContentItem item = ContentItem.builder()
                .title(request.getTitle())
                .author(request.getAuthor())
                .category(request.getCategory())
                .summary(request.getSummary() != null ? request.getSummary() : request.getDescription())
                .body(request.getBody())
                .pdfData(request.getPdfData())
                .pdfName(request.getPdfName())
                .status(status)
                .published(isPublished)
                .slug(generateSlug(request.getTitle()))
                .description(request.getSummary() != null ? request.getSummary() : request.getDescription())
                .contentType(request.getContentType() != null ? request.getContentType() : ContentType.BOOK)
                .isbn(request.getIsbn())
                .issn(request.getIssn())
                .publisher(request.getPublisher())
                .publicationDate(request.getPublicationDate())
                .language(request.getLanguage() != null ? request.getLanguage() : "en")
                .pageCount(request.getPageCount())
                .accessTier(request.getAccessTier())
                .viewOnly(request.getViewOnly() != null ? request.getViewOnly() : true)
                .watermarkRequired(request.getWatermarkRequired() != null ? request.getWatermarkRequired() : false)
                .authors(authors)
                .categories(categories)
                .build();

        if (request.getTags() != null) {
            Set<ContentTag> tags = request.getTags().stream().map(tag -> ContentTag.builder().contentItem(item).tag(tag).build()).collect(Collectors.toSet());
            item.setTags(tags);
        }

        return mapToDto(contentItemRepository.save(item));
    }

    @Transactional
    public ContentItemDto updateContent(Long id, ContentItemUpdateRequest request) {
        ContentItem item = contentItemRepository.findById(id)
                .orElseThrow(() -> new ContentNotFoundException("Content item not found"));

        if (request.getTitle() != null) item.setTitle(request.getTitle());
        if (request.getAuthor() != null) item.setAuthor(request.getAuthor());
        if (request.getCategory() != null) item.setCategory(request.getCategory());
        if (request.getSummary() != null) item.setSummary(request.getSummary());
        if (request.getDescription() != null) item.setDescription(request.getDescription());
        if (request.getBody() != null) item.setBody(request.getBody());
        if (request.getPdfData() != null) item.setPdfData(request.getPdfData());
        if (request.getPdfName() != null) item.setPdfName(request.getPdfName());
        if (request.getStatus() != null) {
            item.setStatus(request.getStatus());
            item.setPublished("Published".equalsIgnoreCase(request.getStatus()));
        }
        if (request.getContentType() != null) item.setContentType(request.getContentType());
        if (request.getIsbn() != null) item.setIsbn(request.getIsbn());
        if (request.getIssn() != null) item.setIssn(request.getIssn());
        if (request.getPublisher() != null) item.setPublisher(request.getPublisher());
        if (request.getPublicationDate() != null) item.setPublicationDate(request.getPublicationDate());
        if (request.getLanguage() != null) item.setLanguage(request.getLanguage());
        if (request.getPageCount() != null) item.setPageCount(request.getPageCount());
        if (request.getAccessTier() != null) item.setAccessTier(request.getAccessTier());
        if (request.getViewOnly() != null) item.setViewOnly(request.getViewOnly());
        if (request.getWatermarkRequired() != null) item.setWatermarkRequired(request.getWatermarkRequired());

        if (request.getAuthorIds() != null) {
            item.setAuthors(new HashSet<>(authorRepository.findAllById(request.getAuthorIds())));
        }
        if (request.getCategoryIds() != null) {
            item.setCategories(new HashSet<>(categoryRepository.findAllById(request.getCategoryIds())));
        }
        if (request.getTags() != null) {
            item.getTags().clear();
            item.getTags().addAll(request.getTags().stream().map(tag -> ContentTag.builder().contentItem(item).tag(tag).build()).collect(Collectors.toSet()));
        }

        return mapToDto(contentItemRepository.save(item));
    }

    @Transactional
    public void deleteContent(Long id) {
        if (!contentItemRepository.existsById(id)) {
            throw new ContentNotFoundException("Content item not found");
        }
        contentItemRepository.deleteById(id);
    }

    public PagedResponse<ContentItemSummaryDto> browseContent(int page, int size, ContentType contentType, String categorySlug, Long authorId, String searchQuery, String sortBy) {
        Sort sort = Sort.by(Sort.Direction.DESC, "createdAt");
        if ("title".equalsIgnoreCase(sortBy)) sort = Sort.by(Sort.Direction.ASC, "title");
        
        Pageable pageable = PageRequest.of(page, size, sort);
        Specification<ContentItem> spec = Specification.where(null);

        if (contentType != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("contentType"), contentType));
        }
        if (searchQuery != null && !searchQuery.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("title")), "%" + searchQuery.toLowerCase() + "%"));
        }
        spec = spec.and((root, query, cb) -> cb.equal(root.get("published"), true));

        Page<ContentItem> itemPage = contentItemRepository.findAll(spec, pageable);
        List<ContentItemSummaryDto> content = itemPage.getContent().stream().map(this::mapToSummaryDto).collect(Collectors.toList());
        return new PagedResponse<>(content, itemPage.getNumber(), itemPage.getSize(), itemPage.getTotalElements(), itemPage.getTotalPages());
    }

    public List<ContentItemSummaryDto> getFeaturedContent() {
        return contentItemRepository.findByFeaturedTrueAndPublishedTrue().stream().map(this::mapToSummaryDto).collect(Collectors.toList());
    }

    @Transactional
    public void publishContent(Long id) {
        ContentItem item = contentItemRepository.findById(id).orElseThrow(() -> new ContentNotFoundException("Not found"));
        item.setPublished(true);
        contentItemRepository.save(item);
    }

    @Transactional
    public void unpublishContent(Long id) {
        ContentItem item = contentItemRepository.findById(id).orElseThrow(() -> new ContentNotFoundException("Not found"));
        item.setPublished(false);
        contentItemRepository.save(item);
    }

    @Transactional
    public void uploadCoverImage(Long contentId, MultipartFile file) {
        ContentItem item = contentItemRepository.findById(contentId).orElseThrow(() -> new ContentNotFoundException("Not found"));
        try {
            Path dirPath = Paths.get(coversPath);
            if (!Files.exists(dirPath)) {
                Files.createDirectories(dirPath);
            }
            String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = dirPath.resolve(filename);
            file.transferTo(filePath);
            item.setCoverImagePath(filePath.toString());
            contentItemRepository.save(item);
        } catch (IOException e) {
            throw new FileStorageException("Failed to store cover image", e);
        }
    }

    private String generateSlug(String title) {
        return title.toLowerCase().replaceAll("[^a-z0-9]+", "-") + "-" + System.currentTimeMillis();
    }

    public List<ContentItemDto> getAllContent(String category, String query, String sort, String status) {
        List<ContentItem> items = contentItemRepository.findAll();
        return items.stream()
                .filter(item -> {
                    if (status != null && !status.isBlank() && !"all".equalsIgnoreCase(status)) {
                        String s = item.getStatus() != null ? item.getStatus() : (Boolean.TRUE.equals(item.getPublished()) ? "Published" : "Draft");
                        if (!s.equalsIgnoreCase(status)) return false;
                    }
                    if (category != null && !category.isBlank() && !"all".equalsIgnoreCase(category)) {
                        String cat = item.getCategory();
                        if (cat == null || !cat.equalsIgnoreCase(category)) return false;
                    }
                    if (query != null && !query.isBlank()) {
                        String q = query.toLowerCase();
                        String t = item.getTitle() != null ? item.getTitle().toLowerCase() : "";
                        String a = item.getAuthor() != null ? item.getAuthor().toLowerCase() : "";
                        String sm = item.getSummary() != null ? item.getSummary().toLowerCase() : "";
                        if (!t.contains(q) && !a.contains(q) && !sm.contains(q)) return false;
                    }
                    return true;
                })
                .sorted((a, b) -> {
                    if ("title".equalsIgnoreCase(sort)) {
                        return a.getTitle().compareToIgnoreCase(b.getTitle());
                    }
                    if ("author".equalsIgnoreCase(sort)) {
                        String authA = a.getAuthor() != null ? a.getAuthor() : "";
                        String authB = b.getAuthor() != null ? b.getAuthor() : "";
                        return authA.compareToIgnoreCase(authB);
                    }
                    java.time.LocalDateTime dateA = a.getCreatedAt() != null ? a.getCreatedAt() : java.time.LocalDateTime.MIN;
                    java.time.LocalDateTime dateB = b.getCreatedAt() != null ? b.getCreatedAt() : java.time.LocalDateTime.MIN;
                    return dateB.compareTo(dateA);
                })
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private ContentItemDto mapToDto(ContentItem item) {
        String effectiveAuthor = item.getAuthor();
        if (effectiveAuthor == null || effectiveAuthor.isBlank()) {
            effectiveAuthor = item.getAuthors().isEmpty() ? "Editorial Staff" : item.getAuthors().iterator().next().getName();
        }

        String effectiveCategory = item.getCategory();
        if (effectiveCategory == null || effectiveCategory.isBlank()) {
            effectiveCategory = item.getCategories().isEmpty() ? "General" : item.getCategories().iterator().next().getName();
        }

        String effectiveStatus = item.getStatus();
        if (effectiveStatus == null || effectiveStatus.isBlank()) {
            effectiveStatus = Boolean.TRUE.equals(item.getPublished()) ? "Published" : "Draft";
        }

        return ContentItemDto.builder()
                .id(item.getId())
                .title(item.getTitle())
                .author(effectiveAuthor)
                .category(effectiveCategory)
                .summary(item.getSummary() != null ? item.getSummary() : item.getDescription())
                .body(item.getBody())
                .pdfData(item.getPdfData())
                .pdfName(item.getPdfName())
                .status(effectiveStatus)
                .slug(item.getSlug())
                .description(item.getDescription())
                .contentType(item.getContentType())
                .isbn(item.getIsbn())
                .issn(item.getIssn())
                .publisher(item.getPublisher())
                .publicationDate(item.getPublicationDate())
                .language(item.getLanguage())
                .pageCount(item.getPageCount())
                .coverImagePath(item.getCoverImagePath())
                .accessTier(item.getAccessTier())
                .viewOnly(item.getViewOnly())
                .watermarkRequired(item.getWatermarkRequired())
                .featured(item.getFeatured())
                .published(item.getPublished())
                .createdAt(item.getCreatedAt())
                .updatedAt(item.getUpdatedAt())
                .authorNames(item.getAuthors().stream().map(Author::getName).collect(Collectors.toList()))
                .categoryNames(item.getCategories().stream().map(Category::getName).collect(Collectors.toList()))
                .tags(item.getTags().stream().map(ContentTag::getTag).collect(Collectors.toList()))
                .build();
    }

    private ContentItemSummaryDto mapToSummaryDto(ContentItem item) {
        String effectiveAuthor = item.getAuthor();
        if (effectiveAuthor == null || effectiveAuthor.isBlank()) {
            effectiveAuthor = item.getAuthors().isEmpty() ? "Editorial Staff" : item.getAuthors().iterator().next().getName();
        }

        String effectiveCategory = item.getCategory();
        if (effectiveCategory == null || effectiveCategory.isBlank()) {
            effectiveCategory = item.getCategories().isEmpty() ? "General" : item.getCategories().iterator().next().getName();
        }

        String effectiveStatus = item.getStatus();
        if (effectiveStatus == null || effectiveStatus.isBlank()) {
            effectiveStatus = Boolean.TRUE.equals(item.getPublished()) ? "Published" : "Draft";
        }

        return ContentItemSummaryDto.builder()
                .id(item.getId())
                .title(item.getTitle())
                .author(effectiveAuthor)
                .category(effectiveCategory)
                .summary(item.getSummary() != null ? item.getSummary() : item.getDescription())
                .body(item.getBody())
                .pdfData(item.getPdfData())
                .pdfName(item.getPdfName())
                .status(effectiveStatus)
                .createdAt(item.getCreatedAt())
                .slug(item.getSlug())
                .contentType(item.getContentType())
                .coverImagePath(item.getCoverImagePath())
                .accessTier(item.getAccessTier())
                .authorNames(item.getAuthors().stream().map(Author::getName).collect(Collectors.toList()))
                .featured(item.getFeatured())
                .build();
    }
}
