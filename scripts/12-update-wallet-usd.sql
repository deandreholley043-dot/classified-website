-- Update users table to store all balances in USD
ALTER TABLE users 
  DROP COLUMN btc_balance,
  ADD COLUMN btc_balance_usd DECIMAL(10, 2) DEFAULT 0,
  ADD COLUMN eth_balance_usd DECIMAL(10, 2) DEFAULT 0,
  ADD COLUMN usdc_balance_usd DECIMAL(10, 2) DEFAULT 0,
  ADD COLUMN usdt_balance_usd DECIMAL(10, 2) DEFAULT 0;

-- Update transactions table to include crypto type and store USD values
ALTER TABLE transactions
  ADD COLUMN crypto_type ENUM('BTC', 'ETH', 'USDC', 'USDT') DEFAULT 'BTC' AFTER user_id,
  CHANGE COLUMN amount_btc amount_crypto DECIMAL(16, 8) NOT NULL;

-- Create payments table for tracking crypto payments
CREATE TABLE IF NOT EXISTS payments (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  ad_id VARCHAR(36),
  crypto_type ENUM('BTC', 'ETH', 'USDC', 'USDT') NOT NULL,
  amount_crypto DECIMAL(16, 8) NOT NULL,
  amount_usd DECIMAL(10, 2) NOT NULL,
  exchange_rate DECIMAL(16, 8) NOT NULL,
  status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
  payment_address VARCHAR(255),
  transaction_hash VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (ad_id) REFERENCES ads(id) ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_crypto_type (crypto_type)
);
