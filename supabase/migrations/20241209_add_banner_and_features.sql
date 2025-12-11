-- Add banner image and additional fields to skills table
ALTER TABLE skills
ADD COLUMN IF NOT EXISTS banner_image TEXT,
ADD COLUMN IF NOT EXISTS view_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS rating DECIMAL(3,2) DEFAULT 0.00;

-- Create storage bucket for skill banners
INSERT INTO storage.buckets (id, name, public)
VALUES ('skill-banners', 'skill-banners', true)
ON CONFLICT (id) DO NOTHING;

-- Set up storage policies for skill banners
CREATE POLICY "Public Access for Skill Banners"
ON storage.objects FOR SELECT
USING (bucket_id = 'skill-banners');

CREATE POLICY "Authenticated users can upload skill banners"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'skill-banners');

CREATE POLICY "Users can update their own skill banners"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'skill-banners' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own skill banners"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'skill-banners' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_skills_visibility ON skills(visibility);
CREATE INDEX IF NOT EXISTS idx_skills_published_at ON skills(published_at);
CREATE INDEX IF NOT EXISTS idx_skills_view_count ON skills(view_count);
CREATE INDEX IF NOT EXISTS idx_skills_rating ON skills(rating);
