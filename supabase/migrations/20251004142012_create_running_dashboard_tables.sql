/*
  # ECO SPEEDERS Running Dashboard Schema

  1. New Tables
    - `team_members`
      - `id` (uuid, primary key) - Unique identifier for each team member
      - `name` (text) - Team member's name
      - `created_at` (timestamptz) - When the member was added
    
    - `runs`
      - `id` (uuid, primary key) - Unique identifier for each run
      - `team_member_id` (uuid, foreign key) - References team_members.id
      - `distance_km` (decimal) - Distance run in kilometers
      - `run_date` (date) - Date of the run
      - `duration_minutes` (integer, optional) - Duration in minutes
      - `created_at` (timestamptz) - When the run was logged

  2. Security
    - Enable RLS on both tables
    - Allow public read access for viewing the dashboard
    - Allow public insert access for logging runs (team dashboard use case)
    
  3. Initial Data
    - Seed the 5 ECO SPEEDERS team members: Min, Michael, Syahmi, Sharad, Uta

  4. Indexes
    - Index on run_date for efficient weekly calculations
    - Index on team_member_id for quick lookups
*/

-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create runs table
CREATE TABLE IF NOT EXISTS runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_member_id uuid NOT NULL REFERENCES team_members(id) ON DELETE CASCADE,
  distance_km decimal(6,2) NOT NULL CHECK (distance_km > 0),
  run_date date NOT NULL,
  duration_minutes integer CHECK (duration_minutes > 0),
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_runs_run_date ON runs(run_date);
CREATE INDEX IF NOT EXISTS idx_runs_team_member_id ON runs(team_member_id);

-- Enable RLS
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE runs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for team_members (public read access)
CREATE POLICY "Anyone can view team members"
  ON team_members FOR SELECT
  USING (true);

-- RLS Policies for runs (public read and insert for team use)
CREATE POLICY "Anyone can view runs"
  ON runs FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert runs"
  ON runs FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update runs"
  ON runs FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete runs"
  ON runs FOR DELETE
  USING (true);

-- Seed ECO SPEEDERS team members
INSERT INTO team_members (name) VALUES
  ('Min'),
  ('Michael'),
  ('Syahmi'),
  ('Sharad'),
  ('Uta')
ON CONFLICT DO NOTHING;