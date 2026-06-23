-- Add visitor analytics table to track IP addresses and locations
CREATE TABLE IF NOT EXISTS visitor_analytics (
  id VARCHAR(36) PRIMARY KEY,
  ad_id VARCHAR(36) NOT NULL,
  ip_address VARCHAR(45) NOT NULL,
  city VARCHAR(100),
  region VARCHAR(100),
  country VARCHAR(100),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ad_id) REFERENCES ads(id) ON DELETE CASCADE,
  INDEX idx_ad_id (ad_id),
  INDEX idx_ip_address (ip_address),
  INDEX idx_city (city),
  INDEX idx_created_at (created_at)
);

-- Add index to existing ad_statistics for better performance
ALTER TABLE ad_statistics ADD INDEX idx_created_at (created_at);
