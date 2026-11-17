CREATE TABLE captcha_challenges (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    challenge_id VARCHAR(100) UNIQUE NOT NULL,
    answer VARCHAR(20) NOT NULL,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_captcha_challenge_id ON captcha_challenges(challenge_id);
CREATE INDEX idx_captcha_ip_created ON captcha_challenges(ip_address, created_at);
