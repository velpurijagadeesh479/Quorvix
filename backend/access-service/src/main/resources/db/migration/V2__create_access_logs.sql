CREATE TABLE access_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    content_item_id BIGINT,
    action ENUM('VIEW','DOWNLOAD','DENIED','SUSPICIOUS') NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    device_fingerprint VARCHAR(255),
    result ENUM('ALLOWED','DENIED') NOT NULL,
    denial_reason VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_access_logs_user_id ON access_logs(user_id);
CREATE INDEX idx_access_logs_content_id ON access_logs(content_item_id);
CREATE INDEX idx_access_logs_action_created ON access_logs(action, created_at);
CREATE INDEX idx_access_logs_ip ON access_logs(ip_address);
