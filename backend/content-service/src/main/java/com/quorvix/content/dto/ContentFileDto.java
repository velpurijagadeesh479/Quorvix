package com.quorvix.content.dto;

import com.quorvix.content.enums.FileType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContentFileDto {
    private Long id;
    private String fileName;
    private FileType fileType;
    private Long fileSize;
    private String checksum;
    private Integer version;
    private LocalDateTime createdAt;
}
