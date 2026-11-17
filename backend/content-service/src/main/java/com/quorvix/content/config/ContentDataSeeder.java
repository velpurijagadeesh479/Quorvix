package com.quorvix.content.config;

import com.quorvix.content.repository.ContentItemRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class ContentDataSeeder implements CommandLineRunner {

    private final ContentItemRepository contentItemRepository;

    @Override
    public void run(String... args) {
        log.info("ContentDataSeeder: Ready. Zero fake/demo publications seeded.");
    }
}
