package com.quorvix.auth.service;

import com.quorvix.auth.entity.CaptchaChallenge;
import com.quorvix.auth.exception.CaptchaRateLimitException;
import com.quorvix.auth.exception.InvalidCaptchaException;
import com.quorvix.auth.repository.CaptchaChallengeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CaptchaService {

    private final CaptchaChallengeRepository captchaRepository;
    private final SecureRandom secureRandom = new SecureRandom();
    
    private static final String CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    private static final int CHALLENGE_LENGTH = 6;
    private static final int EXPIRY_MINUTES = 2;
    private static final int MAX_GENERATIONS_PER_5_MIN = 10;
    private static final int WIDTH = 200;
    private static final int HEIGHT = 80;

    public com.quorvix.auth.dto.CaptchaResponse generateChallenge(String ipAddress) {
        LocalDateTime fiveMinsAgo = LocalDateTime.now().minusMinutes(5);
        int recentCount = captchaRepository.countByIpAddressAndCreatedAtAfter(ipAddress, fiveMinsAgo);
        
        if (recentCount >= MAX_GENERATIONS_PER_5_MIN) {
            throw new CaptchaRateLimitException("Too many CAPTCHA requests. Please try again later.");
        }

        String answer = generateRandomString();
        String challengeId = UUID.randomUUID().toString();
        
        CaptchaChallenge challenge = CaptchaChallenge.builder()
                .challengeId(challengeId)
                .answer(answer)
                .ipAddress(ipAddress)
                .expiresAt(LocalDateTime.now().plusMinutes(EXPIRY_MINUTES))
                .build();
                
        captchaRepository.save(challenge);
        
        String imageBase64 = generateImageBase64(answer);
        return new com.quorvix.auth.dto.CaptchaResponse(challengeId, "data:image/png;base64," + imageBase64);
    }

    public void validateChallenge(String challengeId, String answer) {
        if (challengeId == null || answer == null) {
            throw new InvalidCaptchaException("CAPTCHA challenge ID and answer are required.");
        }
        
        CaptchaChallenge challenge = captchaRepository.findByChallengeId(challengeId)
                .orElseThrow(() -> new InvalidCaptchaException("Invalid CAPTCHA challenge ID."));
                
        challenge.setUsed(true);
        captchaRepository.save(challenge);
        
        if (challenge.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new InvalidCaptchaException("CAPTCHA challenge has expired.");
        }
        
        if (!challenge.getAnswer().equalsIgnoreCase(answer)) {
            throw new InvalidCaptchaException("Incorrect CAPTCHA answer.");
        }
    }

    private String generateRandomString() {
        StringBuilder sb = new StringBuilder(CHALLENGE_LENGTH);
        for (int i = 0; i < CHALLENGE_LENGTH; i++) {
            sb.append(CHARS.charAt(secureRandom.nextInt(CHARS.length())));
        }
        return sb.toString();
    }

    private String generateImageBase64(String text) {
        BufferedImage image = new BufferedImage(WIDTH, HEIGHT, BufferedImage.TYPE_INT_RGB);
        Graphics2D g2d = image.createGraphics();

        // Background
        g2d.setColor(new Color(240 + secureRandom.nextInt(15), 240 + secureRandom.nextInt(15), 240 + secureRandom.nextInt(15)));
        g2d.fillRect(0, 0, WIDTH, HEIGHT);

        // Noise lines
        for (int i = 0; i < 10; i++) {
            g2d.setColor(new Color(150 + secureRandom.nextInt(100), 150 + secureRandom.nextInt(100), 150 + secureRandom.nextInt(100)));
            int x1 = secureRandom.nextInt(WIDTH);
            int y1 = secureRandom.nextInt(HEIGHT);
            int x2 = secureRandom.nextInt(WIDTH);
            int y2 = secureRandom.nextInt(HEIGHT);
            g2d.drawLine(x1, y1, x2, y2);
        }

        // Noise dots
        for (int i = 0; i < 50; i++) {
            g2d.setColor(new Color(150 + secureRandom.nextInt(100), 150 + secureRandom.nextInt(100), 150 + secureRandom.nextInt(100)));
            int x = secureRandom.nextInt(WIDTH);
            int y = secureRandom.nextInt(HEIGHT);
            g2d.fillOval(x, y, 2, 2);
        }

        // Text
        int x = 20;
        for (int i = 0; i < text.length(); i++) {
            int fontSize = 35 + secureRandom.nextInt(10);
            g2d.setFont(new Font("Arial", Font.BOLD | Font.ITALIC, fontSize));
            g2d.setColor(new Color(secureRandom.nextInt(150), secureRandom.nextInt(150), secureRandom.nextInt(150)));
            
            int y = 50 + secureRandom.nextInt(15);
            
            double rotation = (secureRandom.nextDouble() - 0.5) * 0.5;
            g2d.rotate(rotation, x, y);
            g2d.drawString(String.valueOf(text.charAt(i)), x, y);
            g2d.rotate(-rotation, x, y);
            
            x += 25 + secureRandom.nextInt(10);
        }

        g2d.dispose();

        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            ImageIO.write(image, "png", baos);
            byte[] imageBytes = baos.toByteArray();
            return Base64.getEncoder().encodeToString(imageBytes);
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate CAPTCHA image", e);
        }
    }
}
