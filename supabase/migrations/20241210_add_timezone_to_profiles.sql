-- Add timezone field to profiles table
-- This allows users to set their preferred timezone for displaying dates/times

ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS timezone TEXT DEFAULT 'UTC';

-- Add comment explaining the column
COMMENT ON COLUMN profiles.timezone IS 'User preferred timezone (e.g., Asia/Kolkata, America/New_York)';

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_profiles_timezone ON profiles(timezone);
