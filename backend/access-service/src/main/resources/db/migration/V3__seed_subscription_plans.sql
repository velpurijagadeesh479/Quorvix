INSERT INTO subscription_plans (name, slug, description, tier, price, duration_days, max_downloads_per_month, concurrent_devices, active) VALUES
('Free Plan', 'free-plan', 'Basic access to free content', 'FREE', 0.00, 365, 0, 1, TRUE),
('Basic Plan', 'basic-plan', 'Access to subscriber content', 'BASIC', 9.99, 30, 10, 3, TRUE),
('Premium Plan', 'premium-plan', 'Unlimited access to all content', 'PREMIUM', 24.99, 30, 50, 5, TRUE);
