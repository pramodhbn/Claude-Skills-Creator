-- SkillEnt Database Schema
-- Initial migration

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  username TEXT UNIQUE,
  avatar_url TEXT,
  role TEXT CHECK (role IN ('admin', 'founder', 'marketing_aide', 'mentor', 'instructor', 'learner', 'buyer')) DEFAULT 'learner',
  bio TEXT,
  portfolio_slug TEXT UNIQUE,
  social_links JSONB DEFAULT '{}',
  program TEXT CHECK (program IN ('ai_cohort', 'coopt', 'both', 'none')) DEFAULT 'none',
  cohort_batch TEXT,
  mentor_id UUID REFERENCES profiles(id),
  instructor_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID REFERENCES profiles(id) NOT NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  summary TEXT,
  description TEXT,
  category TEXT,
  tags TEXT[] DEFAULT '{}',
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced', 'expert')),
  target_audience TEXT[] DEFAULT '{}',
  benefits TEXT[] DEFAULT '{}',
  features JSONB DEFAULT '[]',
  inputs JSONB DEFAULT '[]',
  outputs JSONB DEFAULT '[]',
  skill_prompt TEXT,
  readme TEXT,
  assets JSONB DEFAULT '{}',
  visibility TEXT CHECK (visibility IN ('private', 'cohort', 'public')) DEFAULT 'private',
  pricing_type TEXT CHECK (pricing_type IN ('free', 'paid')) DEFAULT 'free',
  price DECIMAL(10,2) DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_approved BOOLEAN DEFAULT FALSE,
  version TEXT DEFAULT '1.0.0',
  compatibility JSONB DEFAULT '{"claudeDesktop": true, "claudeCode": true, "claudeWeb": false}',
  dependencies JSONB DEFAULT '{"skills": [], "mcpServers": []}',
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

-- Skill versions (for version history)
CREATE TABLE IF NOT EXISTS skill_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  changes TEXT,
  skill_data JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Coupon codes for monetization
CREATE TABLE IF NOT EXISTS coupons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  creator_id UUID REFERENCES profiles(id),
  code TEXT UNIQUE NOT NULL,
  discount_percent INTEGER DEFAULT 100,
  max_uses INTEGER DEFAULT 1,
  used_count INTEGER DEFAULT 0,
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Downloads/Purchases tracking
CREATE TABLE IF NOT EXISTS downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  coupon_id UUID REFERENCES coupons(id),
  downloaded_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address INET,
  user_agent TEXT
);

-- Reviews and ratings
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  is_verified_download BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(skill_id, user_id)
);

-- Skill categories
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  parent_id UUID REFERENCES categories(id),
  sort_order INTEGER DEFAULT 0
);

-- User favorites
CREATE TABLE IF NOT EXISTS favorites (
  user_id UUID REFERENCES profiles(id),
  skill_id UUID REFERENCES skills(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, skill_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_skills_author ON skills(author_id);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_visibility ON skills(visibility);
CREATE INDEX IF NOT EXISTS idx_skills_tags ON skills USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_downloads_skill ON downloads(skill_id);
CREATE INDEX IF NOT EXISTS idx_coupons_code ON coupons(code);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username);
CREATE INDEX IF NOT EXISTS idx_profiles_portfolio_slug ON profiles(portfolio_slug);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_versions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for Profiles
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies for Skills
CREATE POLICY "Public skills visible to all" ON skills
  FOR SELECT USING (visibility = 'public' AND is_approved = true);

CREATE POLICY "Authors can see own skills" ON skills
  FOR SELECT USING (author_id = auth.uid());

CREATE POLICY "Cohort skills visible to cohort members" ON skills
  FOR SELECT USING (
    visibility = 'cohort' AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid()
      AND program IN ('ai_cohort', 'coopt', 'both')
    )
  );

CREATE POLICY "Authors can insert own skills" ON skills
  FOR INSERT WITH CHECK (author_id = auth.uid());

CREATE POLICY "Authors can update own skills" ON skills
  FOR UPDATE USING (author_id = auth.uid());

CREATE POLICY "Authors can delete own skills" ON skills
  FOR DELETE USING (author_id = auth.uid());

-- Mentors/Instructors can edit mentee/student skills
CREATE POLICY "Mentors can view mentee skills" ON skills
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = skills.author_id
      AND (p.mentor_id = auth.uid() OR p.instructor_id = auth.uid())
    )
  );

CREATE POLICY "Mentors can update mentee skills" ON skills
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = skills.author_id
      AND (p.mentor_id = auth.uid() OR p.instructor_id = auth.uid())
    )
  );

-- RLS Policies for Coupons
CREATE POLICY "Users can view own coupons" ON coupons
  FOR SELECT USING (creator_id = auth.uid());

CREATE POLICY "Skill authors can create coupons" ON coupons
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM skills
      WHERE id = skill_id AND author_id = auth.uid()
    )
  );

CREATE POLICY "Coupon creators can update own coupons" ON coupons
  FOR UPDATE USING (creator_id = auth.uid());

CREATE POLICY "Coupon creators can delete own coupons" ON coupons
  FOR DELETE USING (creator_id = auth.uid());

-- RLS Policies for Downloads
CREATE POLICY "Users can view own downloads" ON downloads
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Anyone can insert downloads" ON downloads
  FOR INSERT WITH CHECK (true);

-- RLS Policies for Reviews
CREATE POLICY "Everyone can view reviews" ON reviews
  FOR SELECT USING (true);

CREATE POLICY "Users can insert own reviews" ON reviews
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own reviews" ON reviews
  FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Users can delete own reviews" ON reviews
  FOR DELETE USING (user_id = auth.uid());

-- RLS Policies for Favorites
CREATE POLICY "Users can view own favorites" ON favorites
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert own favorites" ON favorites
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own favorites" ON favorites
  FOR DELETE USING (user_id = auth.uid());

-- RLS Policies for Categories
CREATE POLICY "Everyone can view categories" ON categories
  FOR SELECT USING (true);

-- RLS Policies for Skill Versions
CREATE POLICY "Users can view own skill versions" ON skill_versions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM skills
      WHERE id = skill_versions.skill_id AND author_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own skill versions" ON skill_versions
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM skills
      WHERE id = skill_versions.skill_id AND author_id = auth.uid()
    )
  );

-- Function to handle updated_at timestamp
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER set_skills_updated_at
  BEFORE UPDATE ON skills
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Insert default categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Pair Programming', 'pair-programming', 'Skills for collaborative coding and pair programming', 1),
  ('Agile', 'agile', 'Skills for agile methodologies and practices', 2),
  ('Documentation', 'documentation', 'Skills for creating and maintaining documentation', 3),
  ('Learning', 'learning', 'Skills for learning and education', 4),
  ('AI Engineering', 'ai-engineering', 'Skills for AI and machine learning engineering', 5),
  ('Custom', 'custom', 'Custom skills created by users', 6)
ON CONFLICT (slug) DO NOTHING;
