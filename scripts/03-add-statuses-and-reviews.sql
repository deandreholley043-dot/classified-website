-- Add new ad statuses and expiration date
ALTER TABLE ads 
MODIFY COLUMN status ENUM('pending', 'approved', 'rejected', 'auto-approved', 'active', 'deactivated', 'expired') DEFAULT 'pending',
ADD COLUMN expiration_date TIMESTAMP NULL AFTER date_approved;

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id VARCHAR(36) PRIMARY KEY,
  ad_id VARCHAR(36) NOT NULL,
  user_id VARCHAR(36) NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (ad_id) REFERENCES ads(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_ad_id (ad_id),
  INDEX idx_user_id (user_id),
  UNIQUE KEY unique_user_ad_review (user_id, ad_id)
);

-- Update existing approved ads to active status
UPDATE ads SET status = 'active' WHERE status IN ('approved', 'auto-approved');
