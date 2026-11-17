package com.quorvix.access.repository;
import com.quorvix.access.entity.UserSubscription;
import com.quorvix.access.enums.SubscriptionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface UserSubscriptionRepository extends JpaRepository<UserSubscription, Long> {
    Optional<UserSubscription> findByUserIdAndStatus(Long userId, SubscriptionStatus status);
    List<UserSubscription> findByStatusAndExpiresAtBefore(SubscriptionStatus status, LocalDateTime dateTime);
}