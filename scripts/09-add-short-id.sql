-- Add short_id field to ads table
ALTER TABLE ads ADD COLUMN short_id VARCHAR(20) UNIQUE NOT NULL DEFAULT '';

-- Create index for faster lookups
CREATE INDEX idx_ads_short_id ON ads(short_id);

-- Update existing ads with generated short IDs (8-digit numbers)
UPDATE ads SET short_id = LPAD(FLOOR(RAND() * 100000000), 8, '0') WHERE short_id = '';
