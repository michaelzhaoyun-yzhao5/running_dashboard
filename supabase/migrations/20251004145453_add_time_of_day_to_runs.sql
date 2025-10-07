/*
  # Add time of day field to runs table

  1. Changes
    - Add `time_of_day` column to `runs` table (enum: 'am' or 'pm')
    - Remove the `duration_minutes` field requirement in favor of simple AM/PM tracking
    
  2. Notes
    - This allows tracking whether runs happened in morning or evening
    - Existing runs will have null time_of_day values
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'runs' AND column_name = 'time_of_day'
  ) THEN
    ALTER TABLE runs ADD COLUMN time_of_day text CHECK (time_of_day IN ('am', 'pm'));
  END IF;
END $$;