package com.quorvix.content.controller;

import com.quorvix.content.service.ContentFileService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/content/files")
@RequiredArgsConstructor
public class ContentFileController {
    private final ContentFileService contentFileService;

    @PostMapping("/{contentId}/upload")
    public ResponseEntity<Void> uploadFile(
            @RequestHeader(value = "X-User-Role", required = false) String role,
            @PathVariable Long contentId,
            @RequestParam("file") MultipartFile file) {
        contentFileService.uploadFile(contentId, file);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{contentId}/read")
    public ResponseEntity<Resource> streamContent(
            @PathVariable Long contentId,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Email") String userEmail,
            @RequestHeader(value = "X-User-Role", required = false) String userRole) {
        Resource resource = contentFileService.getContentStream(contentId, userId, userEmail, userRole);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                .body(resource);
    }

    @GetMapping("/{contentId}/page/{pageNum}")
    public ResponseEntity<String> getPageChunk(
            @PathVariable Long contentId,
            @PathVariable int pageNum,
            @RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(contentFileService.getPageChunk(contentId, pageNum, userId));
    }
}
