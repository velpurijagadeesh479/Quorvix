package com.quorvix.content.controller;

import com.quorvix.content.dto.ContentItemCreateRequest;
import com.quorvix.content.dto.ContentItemDto;
import com.quorvix.content.dto.ContentItemSummaryDto;
import com.quorvix.content.dto.ContentItemUpdateRequest;
import com.quorvix.content.dto.PagedResponse;
import com.quorvix.content.enums.ContentType;
import com.quorvix.content.service.ContentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/content/items")
@RequiredArgsConstructor
public class ContentController {
    private final ContentService contentService;

    @GetMapping({"/", ""})
    public ResponseEntity<List<ContentItemDto>> getAllContent(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String status) {
        String searchQuery = (search != null && !search.isBlank()) ? search : q;
        return ResponseEntity.ok(contentService.getAllContent(category, searchQuery, sort, status));
    }

    @GetMapping("/paged")
    public ResponseEntity<PagedResponse<ContentItemSummaryDto>> browseContent(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) ContentType type,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Long author,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String sort) {
        return ResponseEntity.ok(contentService.browseContent(page, size, type, category, author, search, sort));
    }

    @GetMapping("/featured")
    public ResponseEntity<List<ContentItemSummaryDto>> getFeaturedContent() {
        return ResponseEntity.ok(contentService.getFeaturedContent());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ContentItemDto> getContentById(@PathVariable Long id) {
        return ResponseEntity.ok(contentService.getContentById(id));
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<ContentItemDto> getContentBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(contentService.getContentBySlug(slug));
    }

    @PostMapping({"/", ""})
    public ResponseEntity<ContentItemDto> createContent(
            @Valid @RequestBody ContentItemCreateRequest request) {
        return new ResponseEntity<>(contentService.createContent(request), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ContentItemDto> updateContent(
            @PathVariable Long id, 
            @Valid @RequestBody ContentItemUpdateRequest request) {
        return ResponseEntity.ok(contentService.updateContent(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteContent(
            @PathVariable Long id) {
        contentService.deleteContent(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/publish")
    public ResponseEntity<Void> publishContent(
            @PathVariable Long id) {
        contentService.publishContent(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}/unpublish")
    public ResponseEntity<Void> unpublishContent(
            @PathVariable Long id) {
        contentService.unpublishContent(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/cover")
    public ResponseEntity<Void> uploadCover(
            @PathVariable Long id, 
            @RequestParam("file") MultipartFile file) {
        contentService.uploadCoverImage(id, file);
        return ResponseEntity.ok().build();
    }
}
