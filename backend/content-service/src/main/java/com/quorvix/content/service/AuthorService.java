package com.quorvix.content.service;

import com.quorvix.content.dto.AuthorCreateRequest;
import com.quorvix.content.dto.AuthorDto;
import com.quorvix.content.entity.Author;
import com.quorvix.content.exception.ContentNotFoundException;
import com.quorvix.content.repository.AuthorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthorService {
    private final AuthorRepository authorRepository;

    public List<AuthorDto> getAllAuthors() {
        return authorRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public AuthorDto getAuthorById(Long id) {
        return authorRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new ContentNotFoundException("Author not found"));
    }

    @Transactional
    public AuthorDto createAuthor(AuthorCreateRequest request) {
        Author author = Author.builder()
                .name(request.getName())
                .bio(request.getBio())
                .email(request.getEmail())
                .build();
        return mapToDto(authorRepository.save(author));
    }

    @Transactional
    public AuthorDto updateAuthor(Long id, AuthorCreateRequest request) {
        Author author = authorRepository.findById(id)
                .orElseThrow(() -> new ContentNotFoundException("Author not found"));
        author.setName(request.getName());
        author.setBio(request.getBio());
        author.setEmail(request.getEmail());
        return mapToDto(authorRepository.save(author));
    }

    @Transactional
    public void deleteAuthor(Long id) {
        if (!authorRepository.existsById(id)) {
            throw new ContentNotFoundException("Author not found");
        }
        authorRepository.deleteById(id);
    }

    private AuthorDto mapToDto(Author author) {
        return AuthorDto.builder()
                .id(author.getId())
                .name(author.getName())
                .bio(author.getBio())
                .email(author.getEmail())
                .createdAt(author.getCreatedAt())
                .build();
    }
}
