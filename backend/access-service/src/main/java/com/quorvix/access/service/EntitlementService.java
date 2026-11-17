package com.quorvix.access.service;
import com.quorvix.access.dto.EntitlementCreateRequest;
import com.quorvix.access.dto.EntitlementDto;
import com.quorvix.access.entity.Entitlement;
import com.quorvix.access.exception.EntitlementNotFoundException;
import com.quorvix.access.repository.EntitlementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EntitlementService {
    private final EntitlementRepository repository;

    public EntitlementDto grantEntitlement(EntitlementCreateRequest request) {
        Entitlement entitlement = Entitlement.builder()
            .userId(request.getUserId())
            .contentItemId(request.getContentItemId())
            .grantedBy(request.getGrantedBy())
            .viewOnly(request.getViewOnly() != null ? request.getViewOnly() : true)
            .downloadAllowed(request.getDownloadAllowed() != null ? request.getDownloadAllowed() : false)
            .watermarkRequired(request.getWatermarkRequired() != null ? request.getWatermarkRequired() : true)
            .validFrom(LocalDateTime.now())
            .validUntil(request.getValidUntil())
            .revoked(false)
            .build();
        return mapToDto(repository.save(entitlement));
    }

    public void revokeEntitlement(Long id) {
        Entitlement entitlement = repository.findById(id)
            .orElseThrow(() -> new EntitlementNotFoundException("Entitlement not found"));
        entitlement.setRevoked(true);
        repository.save(entitlement);
    }

    public List<EntitlementDto> getUserEntitlements(Long userId) {
        return repository.findByUserId(userId).stream()
            .map(this::mapToDto)
            .collect(Collectors.toList());
    }

    public Optional<Entitlement> checkEntitlement(Long userId, Long contentItemId) {
        return repository.findByUserIdAndContentItemIdAndRevokedFalse(userId, contentItemId)
            .filter(e -> e.getValidUntil() == null || e.getValidUntil().isAfter(LocalDateTime.now()));
    }

    private EntitlementDto mapToDto(Entitlement entity) {
        EntitlementDto dto = new EntitlementDto();
        dto.setId(entity.getId());
        dto.setUserId(entity.getUserId());
        dto.setContentItemId(entity.getContentItemId());
        dto.setViewOnly(entity.getViewOnly());
        dto.setDownloadAllowed(entity.getDownloadAllowed());
        dto.setWatermarkRequired(entity.getWatermarkRequired());
        dto.setValidFrom(entity.getValidFrom());
        dto.setValidUntil(entity.getValidUntil());
        return dto;
    }
}