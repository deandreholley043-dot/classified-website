-- Users table
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(500),
  role ENUM('user', 'admin') DEFAULT 'user',
  btc_balance DECIMAL(16, 8) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Ads table
CREATE TABLE IF NOT EXISTS ads (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL,
  category ENUM('jobs', 'marketplace', 'services', 'real-estate', 'vehicles', 'community') NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2),
  price_in_btc DECIMAL(16, 8),
  location VARCHAR(100) NOT NULL,
  contact_email VARCHAR(255) NOT NULL,
  contact_phone VARCHAR(50),
  images JSON,
  date_posted TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  date_approved TIMESTAMP NULL,
  ad_type ENUM('free', 'sponsored') DEFAULT 'free',
  status ENUM('pending', 'approved', 'rejected', 'auto-approved') DEFAULT 'pending',
  rejection_reason TEXT,
  views INT DEFAULT 0,
  clicks INT DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_category (category),
  INDEX idx_location (location),
  INDEX idx_user_id (user_id)
);

-- Promo codes table
CREATE TABLE IF NOT EXISTS promo_codes (
  id VARCHAR(36) PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  discount_percentage INT NOT NULL,
  active BOOLEAN DEFAULT true,
  usage_limit INT DEFAULT 0,
  usage_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  amount_btc DECIMAL(16, 8) NOT NULL,
  amount_usd DECIMAL(10, 2) NOT NULL,
  type ENUM('deposit', 'withdrawal', 'payment', 'refund') NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_type (type)
);

-- Ad statistics table
CREATE TABLE IF NOT EXISTS ad_statistics (
  id VARCHAR(36) PRIMARY KEY,
  ad_id VARCHAR(36) NOT NULL,
  event_type ENUM('view', 'click') NOT NULL,
  location_state VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ad_id) REFERENCES ads(id) ON DELETE CASCADE,
  INDEX idx_ad_id (ad_id),
  INDEX idx_event_type (event_type)
);

-- Admin settings table
CREATE TABLE IF NOT EXISTS admin_settings (
  id INT PRIMARY KEY DEFAULT 1,
  auto_approve_enabled BOOLEAN DEFAULT false,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Reports table for spam/flagging
CREATE TABLE IF NOT EXISTS reports (
  id VARCHAR(36) PRIMARY KEY,
  ad_id VARCHAR(36) NOT NULL,
  reporter_user_id VARCHAR(36) NOT NULL,
  reason TEXT NOT NULL,
  status ENUM('pending', 'reviewed', 'dismissed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ad_id) REFERENCES ads(id) ON DELETE CASCADE,
  FOREIGN KEY (reporter_user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_ad_id (ad_id),
  INDEX idx_status (status)
);
