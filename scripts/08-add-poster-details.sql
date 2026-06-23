-- Add poster age and address fields to ads table
ALTER TABLE ads ADD COLUMN poster_age INT;
ALTER TABLE ads ADD COLUMN address VARCHAR(500);

-- Update existing ads with sample data (optional)
UPDATE ads SET poster_age = FLOOR(18 + RAND() * 50) WHERE poster_age IS NULL;
