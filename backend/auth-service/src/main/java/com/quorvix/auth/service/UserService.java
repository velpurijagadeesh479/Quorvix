package com.quorvix.auth.service;

import com.quorvix.auth.dto.UserDto;
import com.quorvix.auth.entity.Role;
import com.quorvix.auth.entity.User;
import com.quorvix.auth.repository.RoleRepository;
import com.quorvix.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public UserDto getUserById(Long id) {
        return userRepository.findById(id)
                .map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public UserDto getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public UserDto createUser(UserDto userDto) {
        String cleanEmail = userDto.getEmail().trim().toLowerCase();
        String pass = (userDto.getPassword() != null && !userDto.getPassword().isBlank())
                ? passwordEncoder.encode(userDto.getPassword())
                : passwordEncoder.encode("Jagadeesh5616@");
        boolean isAdmin = Boolean.TRUE.equals(userDto.getIsAdmin()) || "Admin".equalsIgnoreCase(userDto.getRole());
        Role role = roleRepository.findByName(isAdmin ? "ADMIN" : "SUBSCRIBER").orElse(null);

        User user = User.builder()
                .name(userDto.getName() != null ? userDto.getName() : cleanEmail)
                .email(cleanEmail)
                .plan(userDto.getPlan() != null ? userDto.getPlan() : "Reader")
                .role(isAdmin ? "Admin" : "User")
                .isAdmin(isAdmin)
                .status(userDto.getStatus() != null ? userDto.getStatus() : "Active")
                .memberSince(userDto.getMemberSince() != null ? userDto.getMemberSince() : "November 2026")
                .passwordHash(pass)
                .enabled(true)
                .emailVerified(true)
                .roles(role != null ? Set.of(role) : Set.of())
                .build();
        return mapToDto(userRepository.save(user));
    }

    @Transactional
    public UserDto updateUser(Long id, UserDto userDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        if (userDto.getName() != null) user.setName(userDto.getName());
        if (userDto.getFirstName() != null) user.setFirstName(userDto.getFirstName());
        if (userDto.getLastName() != null) user.setLastName(userDto.getLastName());
        if (userDto.getEmail() != null) user.setEmail(userDto.getEmail());
        if (userDto.getPlan() != null) user.setPlan(userDto.getPlan());
        if (userDto.getRole() != null) user.setRole(userDto.getRole());
        if (userDto.getIsAdmin() != null) user.setIsAdmin(userDto.getIsAdmin());
        if (userDto.getStatus() != null) user.setStatus(userDto.getStatus());
        if (userDto.getEnabled() != null) user.setEnabled(userDto.getEnabled());
        
        return mapToDto(userRepository.save(user));
    }

    @Transactional
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    @Transactional
    public void changePassword(Long id, String newPassword) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    @Transactional
    public UserDto updateRole(Long id, String roleName) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        user.setRole(roleName);
        user.setIsAdmin("Admin".equalsIgnoreCase(roleName));
        roleRepository.findByName(roleName.toUpperCase()).ifPresent(r -> user.getRoles().add(r));
        return mapToDto(userRepository.save(user));
    }

    public UserDto mapToDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .name(user.getName() != null ? user.getName() : user.getEmail())
                .email(user.getEmail())
                .plan(user.getPlan() != null ? user.getPlan() : "Reader")
                .isAdmin(Boolean.TRUE.equals(user.getIsAdmin()))
                .role(user.getRole() != null ? user.getRole() : "User")
                .status(user.getStatus() != null ? user.getStatus() : "Active")
                .memberSince(user.getMemberSince() != null ? user.getMemberSince() : "November 2026")
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .roles(user.getRoles() != null ? user.getRoles().stream().map(Role::getName).collect(Collectors.toSet()) : Set.of())
                .enabled(user.getEnabled())
                .emailVerified(user.getEmailVerified())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
