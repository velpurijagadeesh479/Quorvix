package com.quorvix.access.repository;
import com.quorvix.access.entity.Entitlement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface EntitlementRepository extends JpaRepository<Entitlement, Long> {
    List<Entitlement> findByUserId(Long userId);
    Optional<Entitlement> findByUserIdAndContentItemIdAndRevokedFalse(Long userId, Long contentItemId);
}