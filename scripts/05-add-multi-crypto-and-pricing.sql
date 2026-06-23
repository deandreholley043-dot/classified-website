-- Add support for multiple cryptocurrencies and admin pricing control

-- Update users table to support multiple crypto balances
ALTER TABLE users 
  ADD COLUMN eth_balance DECIMAL(18, 8) DEFAULT 0 AFTER btc_balance,
  ADD COLUMN usdc_balance DECIMAL(18, 2) DEFAULT 0 AFTER eth_balance,
  ADD COLUMN usdt_balance DECIMAL(18, 2) DEFAULT 0 AFTER usdc_balance;

-- Update transactions table to support multiple cryptocurrencies
ALTER TABLE transactions
  MODIFY COLUMN type ENUM('deposit', 'withdrawal', 'payment', 'refund') NOT NULL,
  ADD COLUMN crypto_type ENUM('BTC', 'ETH', 'USDC', 'USDT') NOT NULL DEFAULT 'BTC' AFTER user_id,
  ADD COLUMN amount_crypto DECIMAL(18, 8) NOT NULL AFTER crypto_type,
  CHANGE COLUMN amount_btc amount_btc DECIMAL(16, 8) NULL,
  ADD INDEX idx_crypto_type (crypto_type);

-- Update promo_codes table to support both percentage and fixed amount discounts
ALTER TABLE promo_codes
  ADD COLUMN discount_type ENUM('percentage', 'fixed') NOT NULL DEFAULT 'percentage' AFTER code,
  ADD COLUMN discount_amount DECIMAL(10, 2) NULL AFTER discount_percentage,
  MODIFY COLUMN discount_percentage INT NULL;

-- Create pricing settings table for admin to control ad posting prices
CREATE TABLE IF NOT EXISTS pricing_settings (
  id INT PRIMARY KEY DEFAULT 1,
  free_ad_enabled BOOLEAN DEFAULT true,
  sponsored_ad_price_usd DECIMAL(10, 2) NOT NULL DEFAULT 10.00,
  sponsored_ad_price_btc DECIMAL(16, 8) NULL,
  sponsored_ad_price_eth DECIMAL(18, 8) NULL,
  sponsored_ad_price_usdc DECIMAL(18, 2) NULL,
  sponsored_ad_price_usdt DECIMAL(18, 2) NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default pricing
INSERT INTO pricing_settings (id, sponsored_ad_price_usd) 
VALUES (1, 10.00)
ON DUPLICATE KEY UPDATE id = id;

-- Update ads table to track which crypto was used for payment
ALTER TABLE ads
  ADD COLUMN payment_crypto ENUM('BTC', 'ETH', 'USDC', 'USDT') NULL AFTER ad_type,
  ADD COLUMN payment_amount DECIMAL(18, 8) NULL AFTER payment_crypto;
