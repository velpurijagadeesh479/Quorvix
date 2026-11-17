package com.quorvix.content.service;

import com.quorvix.content.client.AccessServiceClient;
import com.quorvix.content.client.UsageServiceClient;
import com.quorvix.content.dto.AccessVerifyResponse;
import com.quorvix.content.entity.ContentFile;
import com.quorvix.content.entity.ContentItem;
import com.quorvix.content.enums.FileType;
import com.quorvix.content.exception.AccessDeniedException;
import com.quorvix.content.exception.ContentNotFoundException;
import com.quorvix.content.exception.FileStorageException;
import com.quorvix.content.repository.ContentFileRepository;
import com.quorvix.content.repository.ContentItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ContentFileService {
    private final ContentFileRepository contentFileRepository;
    private final ContentItemRepository contentItemRepository;
    private final AccessServiceClient accessServiceClient;
    private final UsageServiceClient usageServiceClient;

    @Value("${content.storage.files-path}")
    private String filesPath;

    @Value("${content.signed-url.secret}")
    private String urlSecret;

    @Transactional
    public void uploadFile(Long contentId, MultipartFile file) {
        ContentItem item = contentItemRepository.findById(contentId).orElseThrow(() -> new ContentNotFoundException("Content not found"));
        try {
            Path dirPath = Paths.get(filesPath);
            if (!Files.exists(dirPath)) {
                Files.createDirectories(dirPath);
            }
            String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = dirPath.resolve(filename);
            file.transferTo(filePath);

            String ext = filename.substring(filename.lastIndexOf('.') + 1).toUpperCase();
            FileType type = FileType.valueOf(ext.equals("PDF") || ext.equals("EPUB") ? ext : "PDF");

            ContentFile contentFile = ContentFile.builder()
                    .contentItem(item)
                    .fileName(filename)
                    .filePath(filePath.toString())
                    .fileType(type)
                    .fileSize(file.getSize())
                    .version(1)
                    .build();

            contentFileRepository.save(contentFile);
        } catch (IOException e) {
            throw new FileStorageException("Failed to store file", e);
        }
    }

    public Resource getContentStream(Long contentId, Long userId, String userEmail, String userRole) {
        ContentItem item = contentItemRepository.findById(contentId)
                .orElseThrow(() -> new ContentNotFoundException("Content not found"));

        AccessVerifyResponse access = accessServiceClient.verifyAccess(
                userId, contentId, item.getAccessTier().name(), null, null).block();
        if (access == null || !access.isAllowed()) {
            throw new AccessDeniedException("User does not have access to this content");
        }

        List<ContentFile> files = contentFileRepository.findByContentItemId(contentId);
        if (files.isEmpty()) {
            throw new ContentNotFoundException("File not found for content");
        }

        ContentFile file = files.get(0);
        try {
            Path filePath = Paths.get(file.getFilePath());
            Resource resource = new UrlResource(filePath.toUri());
            if (resource.exists() || resource.isReadable()) {
                usageServiceClient.logUsage(userId, userEmail, contentId);
                return resource;
            } else {
                throw new FileStorageException("Could not read file");
            }
        } catch (AccessDeniedException e) {
            throw e;
        } catch (Exception e) {
            throw new FileStorageException("Could not read file", e);
        }
    }

    public String getPageChunk(Long contentId, int pageNumber, Long userId) {
        ContentItem item = contentItemRepository.findById(contentId)
                .orElseThrow(() -> new ContentNotFoundException("Content not found"));
        AccessVerifyResponse access = accessServiceClient.verifyAccess(
                userId, contentId, item.getAccessTier().name(), null, null).block();
        if (access == null || !access.isAllowed()) {
            throw new AccessDeniedException("User does not have access to this content");
        }
        return "Simulated content for page " + pageNumber + " of content " + contentId;
    }

    public String generateSignedUrl(Long contentId, Long userId) {
        long expiry = System.currentTimeMillis() + 5 * 60 * 1000;
        String token = UUID.randomUUID().toString(); // simplified HMAC simulation
        return "/api/content/files/" + contentId + "/read?token=" + token + "&expires=" + expiry;
    }
}
