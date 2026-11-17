package com.quorvix.access.dto;
import lombok.Data;
import java.util.List;

@Data
public class AccessLogPagedResponse {
    private List<AccessLogDto> content;
    private int pageNumber;
    private int pageSize;
    private long totalElements;
    private int totalPages;
    private boolean last;
}