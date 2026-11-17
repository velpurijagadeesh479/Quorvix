package com.quorvix.content.repository;

import com.quorvix.content.entity.ContentReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ContentReviewRepository extends JpaRepository<ContentReview, Long> {
    List<ContentReview> findByContentIdOrderByCreatedAtDesc(Long contentId);
}
