-- ========================================================
-- QUORVIX PLATFORM: COMPLETE UNIFIED DATABASE SCRIPT
-- Database: quorvix
-- ========================================================

-- Clean up existing tables
DROP TABLE IF EXISTS reading_sessions CASCADE;
DROP TABLE IF EXISTS platform_activities CASCADE;
DROP TABLE IF EXISTS platform_settings CASCADE;
DROP TABLE IF EXISTS user_subscriptions CASCADE;
DROP TABLE IF EXISTS subscription_plans CASCADE;
DROP TABLE IF EXISTS content_reviews CASCADE;
DROP TABLE IF EXISTS content_items CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS refresh_tokens CASCADE;
DROP TABLE IF EXISTS user_roles CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- --------------------------------------------------------
-- 1. USERS & ROLES
-- --------------------------------------------------------
CREATE TABLE roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

INSERT INTO roles (id, name) VALUES 
(1, 'ADMIN'), 
(2, 'SUBSCRIBER'), 
(3, 'AUTHOR');

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    name VARCHAR(255),
    plan VARCHAR(50) DEFAULT 'Reader',
    role VARCHAR(50) DEFAULT 'User',
    is_admin BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'Active',
    member_since VARCHAR(100) DEFAULT 'November 2026',
    enabled BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_roles (
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id BIGINT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    revoked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Default Admin User (Password: Jagadeesh5616@)
INSERT INTO users (id, email, password_hash, first_name, last_name, name, plan, role, is_admin, status, member_since, enabled, email_verified)
VALUES (1, 'admin@quorvix.com', '$2a$10$wT3W47zN0x3gHw2e4h0sDuG.aNqV.fC1M1iGk2m4/9l.n8qL2vF6e', 'Platform', 'Admin', 'Platform Admin', 'Institution', 'Administrator', TRUE, 'Active', 'November 2026', TRUE, TRUE);

INSERT INTO user_roles (user_id, role_id) VALUES (1, 1);

-- --------------------------------------------------------
-- 2. PUBLICATIONS & CONTENT
-- --------------------------------------------------------
CREATE TABLE categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO categories (name, slug, description) VALUES
('Artificial Intelligence', 'ai', 'Machine learning and autonomous systems'),
('Quantum Physics', 'quantum', 'Quantum mechanics and computation'),
('Cybersecurity', 'security', 'Zero trust and distributed security');

CREATE TABLE content_items (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(500) UNIQUE,
    author VARCHAR(255),
    category VARCHAR(100),
    summary TEXT,
    pdf_name VARCHAR(255),
    status VARCHAR(50) DEFAULT 'Published',
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO content_items (id, title, author, category, summary, status, featured) VALUES 
(1, 'Autonomous AI Systems in Modern Cloud Architecture', 'Dr. Elena Vance', 'Artificial Intelligence', 'An in-depth analysis of distributed microservices, event-driven reactive architectures, and real-time state synchronization.', 'Published', TRUE),
(2, 'Quantum Computing: Algorithms and Cryptographic Impacts', 'Prof. Marcus Chen', 'Quantum Physics', 'Examining post-quantum encryption, lattice cryptography, and the migration timeline for global communication networks.', 'Published', TRUE),
(3, 'Zero-Trust Security Models in Enterprise Microservices', 'Sarah Jenkins, CISSP', 'Cybersecurity', 'Comprehensive blueprints for mTLS, token rotation, and identity propagation in high-throughput API gateways.', 'Published', FALSE);

CREATE TABLE content_reviews (
    id BIGSERIAL PRIMARY KEY,
    content_id BIGINT NOT NULL REFERENCES content_items(id) ON DELETE CASCADE,
    user_id BIGINT,
    user_name VARCHAR(255),
    rating INT DEFAULT 5,
    review_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- --------------------------------------------------------
-- 3. SUBSCRIPTIONS & PLANS
-- --------------------------------------------------------
CREATE TABLE subscription_plans (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    tier VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    duration_days INT NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO subscription_plans (id, name, slug, description, tier, price, duration_days, active) VALUES
(1, 'Reader', 'reader', 'Basic reading access to catalog', 'FREE', 0.00, 365, TRUE),
(2, 'Scholar', 'scholar', 'Full research catalog and PDF downloads', 'BASIC', 19.99, 30, TRUE),
(3, 'Institution', 'institution', 'Organization-wide multi-user access', 'PREMIUM', 99.99, 30, TRUE);

CREATE TABLE user_subscriptions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plan_id BIGINT NOT NULL REFERENCES subscription_plans(id),
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    auto_renew BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO user_subscriptions (user_id, plan_id, status, started_at, expires_at)
VALUES (1, 3, 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '365 days');

-- --------------------------------------------------------
-- 4. USAGE, SESSIONS & SETTINGS
-- --------------------------------------------------------
CREATE TABLE reading_sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    content_item_id BIGINT NOT NULL,
    session_start TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    session_end TIMESTAMP,
    duration_seconds INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE platform_activities (
    id BIGSERIAL PRIMARY KEY,
    action VARCHAR(255) NOT NULL,
    target VARCHAR(255),
    time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE platform_settings (
    id BIGSERIAL PRIMARY KEY,
    platform_name VARCHAR(255) DEFAULT 'Quorvix',
    support_email VARCHAR(255) DEFAULT 'support@quorvix.com',
    maintenance BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO platform_settings (id, platform_name, support_email, maintenance) VALUES
(1, 'Quorvix', 'support@quorvix.com', FALSE);

-- ========================================================
-- ALL DONE: View tables to verify
-- ========================================================
SELECT 'Tables successfully created and populated!' AS status;
