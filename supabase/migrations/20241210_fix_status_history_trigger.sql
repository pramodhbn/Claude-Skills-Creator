-- Fix for skill_status_history foreign key constraint violation
-- The issue: BEFORE trigger tries to insert history before skill.id exists
-- Solution: Change to AFTER trigger

-- Drop the old trigger
DROP TRIGGER IF EXISTS skill_status_change_trigger ON skills;

-- Recreate the trigger function to work as AFTER trigger
CREATE OR REPLACE FUNCTION log_skill_status_change()
RETURNS TRIGGER AS $$
BEGIN
  -- Only log if status actually changed or it's a new insert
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
      NEW.id,  -- Now safe because row already exists
      CASE WHEN TG_OP = 'UPDATE' THEN OLD.status ELSE NULL END,
      NEW.status,
      NEW.author_id,
      NEW.publish_start_date,
      NEW.publish_end_date,
      NOW()
    );
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create AFTER trigger instead of BEFORE trigger
CREATE TRIGGER skill_status_change_trigger
  AFTER INSERT OR UPDATE ON skills
  FOR EACH ROW
  EXECUTE FUNCTION log_skill_status_change();

-- Update last_status_change manually since we can't do it in AFTER trigger
-- Create a separate BEFORE trigger just for updating the timestamp
CREATE OR REPLACE FUNCTION update_skill_status_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  IF (TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status) OR TG_OP = 'INSERT' THEN
    NEW.last_status_change = NOW();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS skill_status_timestamp_trigger ON skills;
CREATE TRIGGER skill_status_timestamp_trigger
  BEFORE INSERT OR UPDATE ON skills
  FOR EACH ROW
  EXECUTE FUNCTION update_skill_status_timestamp();

-- Add a comment explaining the fix
COMMENT ON FUNCTION log_skill_status_change() IS 'AFTER trigger to log status changes - must run after row exists to avoid FK constraint violation';
COMMENT ON FUNCTION update_skill_status_timestamp() IS 'BEFORE trigger to update last_status_change timestamp';
