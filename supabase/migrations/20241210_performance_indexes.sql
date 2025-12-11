-- Performance Optimization: Database Indexes
-- Adds indexes for commonly queried columns to speed up page loads

-- Skills table indexes (if not already exist)
CREATE INDEX IF NOT EXISTS idx_skills_slug ON skills(slug);
CREATE INDEX IF NOT EXISTS idx_skills_status_visibility ON skills(status, visibility) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_skills_author_status ON skills(author_id, status);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_created_at ON skills(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_skills_published_at ON skills(published_at DESC) WHERE status = 'published';

-- Composite index for public skill queries
CREATE INDEX IF NOT EXISTS idx_skills_public_browse ON skills(status, visibility, category, created_at DESC)
WHERE deleted_at IS NULL AND status = 'published' AND visibility = 'public';

-- Profiles table indexes
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username) WHERE username IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);

-- Add comments for documentation
COMMENT ON INDEX idx_skills_slug IS 'Fast lookup for public skill pages by slug';
COMMENT ON INDEX idx_skills_status_visibility IS 'Optimizes queries filtering by status and visibility';
COMMENT ON INDEX idx_skills_author_status IS 'Speeds up dashboard queries showing user''s skills';
COMMENT ON INDEX idx_skills_public_browse IS 'Composite index for public browse/explore pages';
COMMENT ON INDEX idx_profiles_username IS 'Fast lookup for public profile pages';
