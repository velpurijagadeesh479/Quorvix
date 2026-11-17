CREATE TABLE reading_sessions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    content_item_id BIGINT NOT NULL,
    session_start TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    session_end TIMESTAMP,
    duration_seconds INT DEFAULT 0,
    device_type VARCHAR(50),
    browser VARCHAR(100),
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_rs_user_id ON reading_sessions(user_id);
CREATE INDEX idx_rs_content_item_id ON reading_sessions(content_item_id);
CREATE INDEX idx_rs_user_content ON reading_sessions(user_id, content_item_id);

CREATE TABLE reading_progress (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    content_item_id BIGINT NOT NULL,
    current_page INT DEFAULT 0,
    total_pages INT DEFAULT 0,
    progress_percent DECIMAL(5,2) DEFAULT 0.00,
    last_read_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE INDEX uk_rp_user_content (user_id, content_item_id)
);

CREATE TABLE engagement_metrics (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    total_reading_time_seconds BIGINT DEFAULT 0,
    total_items_opened INT DEFAULT 0,
    total_items_completed INT DEFAULT 0,
    total_sessions INT DEFAULT 0,
    avg_session_duration_seconds INT DEFAULT 0,
    last_active_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE INDEX uk_em_user_id (user_id)
);
