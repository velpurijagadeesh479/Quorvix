package com.quorvix.auth.config;

import com.quorvix.auth.entity.Role;
import com.quorvix.auth.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class AuthDataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) {
        // Ensure standard role metadata exists in SQL
        roleRepository.findByName("ADMIN").orElseGet(() -> roleRepository.save(new Role(null, "ADMIN")));
        roleRepository.findByName("SUBSCRIBER").orElseGet(() -> roleRepository.save(new Role(null, "SUBSCRIBER")));
        roleRepository.findByName("AUTHOR").orElseGet(() -> roleRepository.save(new Role(null, "AUTHOR")));
        log.info("Role metadata verified in SQL. No initial users seeded.");
    }
}
