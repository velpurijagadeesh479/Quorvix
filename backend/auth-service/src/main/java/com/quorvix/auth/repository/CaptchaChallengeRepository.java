package com.quorvix.auth.repository;

import com.quorvix.auth.entity.CaptchaChallenge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface CaptchaChallengeRepository extends JpaRepository<CaptchaChallenge, Long> {
    Optional<CaptchaChallenge> findByChallengeId(String challengeId);
    int countByIpAddressAndCreatedAtAfter(String ipAddress, LocalDateTime since);
}
