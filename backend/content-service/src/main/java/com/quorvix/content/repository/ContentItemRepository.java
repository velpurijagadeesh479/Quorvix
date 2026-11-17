package com.quorvix.content.repository;

import com.quorvix.content.entity.ContentItem;
import com.quorvix.content.enums.ContentType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ContentItemRepository extends JpaRepository<ContentItem, Long>, JpaSpecificationExecutor<ContentItem> {
    Optional<ContentItem> findBySlug(String slug);
    List<ContentItem> findByFeaturedTrueAndPublishedTrue();
}
