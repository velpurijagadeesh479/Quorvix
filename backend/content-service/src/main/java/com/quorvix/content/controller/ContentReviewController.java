package com.quorvix.content.controller;

import com.quorvix.content.entity.ContentReview;
import com.quorvix.content.repository.ContentReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/content/reviews")
@RequiredArgsConstructor
public class ContentReviewController {

    private final ContentReviewRepository reviewRepository;

    @GetMapping("/{contentId}")
    public ResponseEntity<List<ContentReview>> getReviewsByContentId(@PathVariable Long contentId) {
        return ResponseEntity.ok(reviewRepository.findByContentIdOrderByCreatedAtDesc(contentId));
    }

    @PostMapping({"", "/"})
    public ResponseEntity<ContentReview> createReview(@RequestBody ContentReview review) {
        if (review.getRating() == null || review.getRating() < 1) review.setRating(5);
        if (review.getUserName() == null || review.getUserName().isBlank()) review.setUserName("Reader");
        ContentReview saved = reviewRepository.save(review);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }
}
