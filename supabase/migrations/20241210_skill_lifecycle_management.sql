-- Skill Lifecycle Management Migration
-- Adds comprehensive publishing, scheduling, archiving, and deletion support

-- Add new columns for skill lifecycle management
ALTER TABLE skills ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'scheduled', 'unpublished', 'archived'));
ALTER TABLE skills ADD COLUMN IF NOT EXISTS publish_start_date TIMESTAMP WITH TIME ZONE;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS publish_end_date TIMESTAMP WITH TIME ZONE;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS unpublished_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS unpublished_reason TEXT;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS archived_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS archived_reason TEXT;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE skills ADD COLUMN IF NOT EXISTS last_status_change TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_skills_status ON skills(status);
CREATE INDEX IF NOT EXISTS idx_skills_publish_start_date ON skills(publish_start_date);
CREATE INDEX IF NOT EXISTS idx_skills_publish_end_date ON skills(publish_end_date);
CREATE INDEX IF NOT EXISTS idx_skills_archived_at ON skills(archived_at);
CREATE INDEX IF NOT EXISTS idx_skills_deleted_at ON skills(deleted_at);

-- Create skill status history table for audit trail
CREATE TABLE IF NOT EXISTS skill_status_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status TEXT NOT NULL,
  changed_by UUID REFERENCES profiles(id),
  reason TEXT,
  scheduled_start TIMESTAMP WITH TIME ZONE,
  scheduled_end TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_skill_status_history_skill_id ON skill_status_history(skill_id);
CREATE INDEX IF NOT EXISTS idx_skill_status_history_created_at ON skill_status_history(created_at DESC);

-- Update existing skills to have 'published' status if they have published_at set
UPDATE skills
SET status = 'published',
    last_status_change = published_at
WHERE published_at IS NOT NULL AND status IS NULL;

-- Update existing skills without published_at to 'draft'
UPDATE skills
SET status = 'draft'
WHERE published_at IS NULL AND status IS NULL;

-- Function to automatically update skill status based on schedule
CREATE OR REPLACE FUNCTION update_scheduled_skill_status()
RETURNS void AS $$
BEGIN
  -- Update scheduled skills to published when start date is reached
  UPDATE skills
  SET status = 'published',
      published_at = NOW(),
      last_status_change = NOW()
  WHERE status = 'scheduled'
    AND publish_start_date IS NOT NULL
    AND publish_start_date <= NOW()
    AND (publish_end_date IS NULL OR publish_end_date > NOW());

  -- Update published skills to unpublished when end date is reached
  UPDATE skills
  SET status = 'unpublished',
      unpublished_at = NOW(),
      unpublished_reason = 'Scheduled end date reached',
      last_status_change = NOW()
  WHERE status = 'published'
    AND publish_end_date IS NOT NULL
    AND publish_end_date <= NOW();
END;
$$ LANGUAGE plpgsql;

-- Create a trigger function to log status changes
CREATE OR REPLACE FUNCTION log_skill_status_change()
RETURNS TRIGGER AS $$
BEGIN
  -- Only log if status actually changed
  IF (TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status) OR TG_OP = 'INSERT' THEN
    INSERT INTO skill_status_history (
      skill_id,
      from_status,
      to_status,
      changed_by,
      scheduled_start,
      scheduled_end,
      created_at
    ) VALUES (
      NEW.id,
      CASE WHEN TG_OP = 'UPDATE' THEN OLD.status ELSE NULL END,
      NEW.status,
      NEW.author_id,
      NEW.publish_start_date,
      NEW.publish_end_date,
      NOW()
    );

    -- Update last_status_change timestamp
    NEW.last_status_change = NOW();
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for status change logging
DROP TRIGGER IF EXISTS skill_status_change_trigger ON skills;
CREATE TRIGGER skill_status_change_trigger
  BEFORE INSERT OR UPDATE ON skills
  FOR EACH ROW
  EXECUTE FUNCTION log_skill_status_change();

-- Add comments for documentation
COMMENT ON COLUMN skills.status IS 'Current lifecycle status: draft, published, scheduled, unpublished, archived';
COMMENT ON COLUMN skills.publish_start_date IS 'When skill should automatically become published (for scheduled publishing)';
COMMENT ON COLUMN skills.publish_end_date IS 'When skill should automatically become unpublished (NULL = forever)';
COMMENT ON COLUMN skills.unpublished_at IS 'Timestamp when skill was unpublished';
COMMENT ON COLUMN skills.unpublished_reason IS 'Reason for unpublishing';
COMMENT ON COLUMN skills.archived_at IS 'Timestamp when skill was archived';
COMMENT ON COLUMN skills.archived_reason IS 'Reason for archiving';
COMMENT ON COLUMN skills.deleted_at IS 'Soft delete timestamp';
COMMENT ON COLUMN skills.last_status_change IS 'Timestamp of last status change';

COMMENT ON TABLE skill_status_history IS 'Audit trail of all skill status changes';
