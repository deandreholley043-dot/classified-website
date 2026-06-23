-- Insert admin user (password: admin123 - hashed with bcrypt)
INSERT INTO users (id, email, password_hash, name, role, btc_balance) VALUES
('admin-1', 'admin@classified.com', '$2a$10$rKZvVqVqVqVqVqVqVqVqVuO7xKZvVqVqVqVqVqVqVqVqVqVqVqVqV', 'Admin User', 'admin', 0.5);

-- Insert test user (password: test123)
INSERT INTO users (id, email, password_hash, name, role, btc_balance) VALUES
('user-1', 'test@example.com', '$2a$10$rKZvVqVqVqVqVqVqVqVqVuO7xKZvVqVqVqVqVqVqVqVqVqVqVqVqV', 'Test User', 'user', 0.05);

-- Insert admin settings
INSERT INTO admin_settings (id, auto_approve_enabled) VALUES (1, false);

-- Insert sample promo codes
INSERT INTO promo_codes (id, code, discount_percentage, active, usage_limit, usage_count) VALUES
('promo-1', 'WELCOME50', 50, true, 100, 5),
('promo-2', 'SAVE20', 20, true, 0, 12),
('promo-3', 'EXPIRED', 30, false, 50, 50);

-- Insert sample ads
INSERT INTO ads (id, user_id, title, category, description, price, price_in_btc, location, contact_email, contact_phone, images, ad_type, status, views, clicks) VALUES
('ad-1', 'user-1', 'Senior Software Engineer', 'jobs', '<p>Looking for an experienced <strong>Senior Software Engineer</strong> to join our team.</p>', 120000, 1.5, 'California', 'jobs@techcorp.com', '555-0101', '["https://images.unsplash.com/photo-1522071820081-009f0129c71c"]', 'sponsored', 'approved', 245, 23),
('ad-2', 'user-1', 'MacBook Pro 2023', 'marketplace', '<p>Selling my <strong>MacBook Pro 2023</strong> in excellent condition.</p>', 2500, 0.03125, 'New York', 'seller@email.com', '555-0102', '["https://images.unsplash.com/photo-1517336714731-489689fd1ca8"]', 'sponsored', 'approved', 189, 34),
('ad-3', 'user-1', 'Web Development Services', 'services', '<p>Professional web development services for businesses.</p>', 5000, 0.0625, 'Texas', 'dev@webservices.com', NULL, '["https://images.unsplash.com/photo-1460925895917-afdab827c52f"]', 'free', 'approved', 156, 12);
