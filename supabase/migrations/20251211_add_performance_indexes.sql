-- Add indexes for performance optimization
-- These indexes will dramatically speed up common queries

-- Index for filtering published, public, non-deleted skills (explore page)
CREATE INDEX IF NOT EXISTS idx_skills_public_published
ON skills (status, visibility, deleted_at)
WHERE status = 'published' AND visibility = 'public' AND deleted_at IS NULL;

-- Index for slug lookups (skill detail pages)
CREATE INDEX IF NOT EXISTS idx_skills_slug
ON skills (slug)
WHERE deleted_at IS NULL;

-- Index for author lookups (my skills page)
CREATE INDEX IF NOT EXISTS idx_skills_author
ON skills (author_id, created_at DESC)
WHERE deleted_at IS NULL;

-- Index for category filtering
CREATE INDEX IF NOT EXISTS idx_skills_category
ON skills (category)
WHERE status = 'published' AND visibility = 'public' AND deleted_at IS NULL;

-- Index for difficulty filtering
CREATE INDEX IF NOT EXISTS idx_skills_difficulty
ON skills (difficulty)
WHERE status = 'published' AND visibility = 'public' AND deleted_at IS NULL;

-- Index for search queries (name and description)
CREATE INDEX IF NOT EXISTS idx_skills_search_name
ON skills USING gin(to_tsvector('english', name));

CREATE INDEX IF NOT EXISTS idx_skills_search_description
ON skills USING gin(to_tsvector('english', description));

-- Index for downloads table lookups
CREATE INDEX IF NOT EXISTS idx_downloads_skill_id
ON downloads (skill_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_downloads_user_id
ON downloads (user_id, created_at DESC);

-- Index for coupons lookups
CREATE INDEX IF NOT EXISTS idx_coupons_skill_code
ON coupons (skill_id, code)
WHERE is_active = true;

-- Index for profiles username lookup
CREATE INDEX IF NOT EXISTS idx_profiles_username
ON profiles (username)
WHERE username IS NOT NULL;

-- Analyze tables to update statistics
ANALYZE skills;
ANALYZE downloads;
ANALYZE coupons;
ANALYZE profiles;
