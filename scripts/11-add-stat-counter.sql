-- Add StatCounter tables for visitor and page view tracking

CREATE TABLE IF NOT EXISTS visitor_sessions (
  id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
  visitor_ip VARCHAR(45) NOT NULL,
  user_agent TEXT,
  referrer TEXT,
  landing_page TEXT,
  last_activity DATETIME NOT NULL,
  page_views INT DEFAULT 1,
  city VARCHAR(100),
  region VARCHAR(100),
  country VARCHAR(100),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_visitor_ip (visitor_ip),
  INDEX idx_last_activity (last_activity),
  INDEX idx_city (city),
  INDEX idx_country (country)
);

CREATE TABLE IF NOT EXISTS page_views (
  id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
  session_id VARCHAR(36) NOT NULL,
  page_url TEXT NOT NULL,
  page_title VARCHAR(255),
  timestamp DATETIME NOT NULL,
  time_on_page INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (session_id) REFERENCES visitor_sessions(id) ON DELETE CASCADE,
  INDEX idx_session_id (session_id),
  INDEX idx_timestamp (timestamp)
);
