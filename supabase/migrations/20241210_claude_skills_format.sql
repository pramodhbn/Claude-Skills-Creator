-- Migration: Claude Skills Format Compliance
-- Adds required fields for official Claude Skills format support
-- Date: December 10, 2024

-- Add dependencies and license fields to skills table
ALTER TABLE skills
ADD COLUMN IF NOT EXISTS dependencies TEXT,
ADD COLUMN IF NOT EXISTS license TEXT DEFAULT 'MIT';

-- Add comments for documentation
COMMENT ON COLUMN skills.dependencies IS 'Required packages (e.g., python>=3.8, pandas>=1.5.0)';
COMMENT ON COLUMN skills.license IS 'License type (MIT, Apache-2.0, GPL-3.0, etc.)';

-- Create skill_resources table for resource files
CREATE TABLE IF NOT EXISTS skill_resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  filepath TEXT NOT NULL,
  file_type TEXT NOT NULL CHECK (file_type IN ('image', 'script', 'data', 'document')),
  mime_type TEXT,
  file_size INTEGER,
  storage_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT unique_skill_filepath UNIQUE(skill_id, filepath)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_skill_resources_skill_id ON skill_resources(skill_id);
CREATE INDEX IF NOT EXISTS idx_skill_resources_file_type ON skill_resources(file_type);
CREATE INDEX IF NOT EXISTS idx_skills_dependencies ON skills(dependencies) WHERE dependencies IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_skills_license ON skills(license);

-- Add comments for skill_resources table
COMMENT ON TABLE skill_resources IS 'Resource files (images, scripts, data) associated with Claude Skills';
COMMENT ON COLUMN skill_resources.filename IS 'Original filename';
COMMENT ON COLUMN skill_resources.filepath IS 'Path within skill folder (e.g., resources/logo.png)';
COMMENT ON COLUMN skill_resources.file_type IS 'Type: image, script, data, document';
COMMENT ON COLUMN skill_resources.storage_url IS 'Supabase storage URL or path';

-- Enable RLS on skill_resources
ALTER TABLE skill_resources ENABLE ROW LEVEL SECURITY;

-- RLS Policies for skill_resources

-- Policy: Users can view resources for public published skills
CREATE POLICY "Public can view published skill resources"
  ON skill_resources
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM skills
      WHERE skills.id = skill_resources.skill_id
        AND skills.status = 'published'
        AND skills.visibility = 'public'
        AND skills.deleted_at IS NULL
    )
  );

-- Policy: Authors can view their own skill resources
CREATE POLICY "Authors can view own skill resources"
  ON skill_resources
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM skills
      WHERE skills.id = skill_resources.skill_id
        AND skills.author_id = auth.uid()
    )
  );

-- Policy: Authors can insert resources to their own skills
CREATE POLICY "Authors can insert own skill resources"
  ON skill_resources
  FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM skills
      WHERE skills.id = skill_resources.skill_id
        AND skills.author_id = auth.uid()
    )
  );

-- Policy: Authors can update their own skill resources
CREATE POLICY "Authors can update own skill resources"
  ON skill_resources
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM skills
      WHERE skills.id = skill_resources.skill_id
        AND skills.author_id = auth.uid()
    )
  );

-- Policy: Authors can delete their own skill resources
CREATE POLICY "Authors can delete own skill resources"
  ON skill_resources
  FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM skills
      WHERE skills.id = skill_resources.skill_id
        AND skills.author_id = auth.uid()
    )
  );

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Migration completed successfully: Claude Skills format support added';
END $$;
