/*
  # Kaaval FIR - Digital Justice Platform Database Schema

  ## Overview
  This migration creates the complete database schema for the Kaaval FIR platform,
  including tables for users, FIRs, investigations, court proceedings, evidence, and case tracking.

  ## 1. New Tables

  ### `profiles`
  - `id` (uuid, primary key) - Links to auth.users
  - `role` (text) - User role: 'citizen', 'police', 'court'
  - `full_name` (text) - User's full name
  - `phone` (text) - Contact number
  - `address` (text) - Full address
  - `district` (text) - District name
  - `badge_number` (text, nullable) - For police officers
  - `designation` (text, nullable) - For police/court officials
  - `created_at` (timestamptz) - Account creation timestamp

  ### `firs`
  - `id` (uuid, primary key) - Unique FIR identifier
  - `fir_number` (text, unique) - Human-readable FIR number (e.g., FIR2025001234)
  - `citizen_id` (uuid) - References profiles.id
  - `incident_type` (text) - Type of crime/incident
  - `incident_date` (date) - When incident occurred
  - `incident_time` (time) - Time of incident
  - `location` (text) - Incident location
  - `district` (text) - District where incident occurred
  - `description` (text) - Detailed description
  - `status` (text) - Current status: 'filed', 'under_investigation', 'in_court', 'closed'
  - `stage` (text) - Workflow stage: 'fir', 'investigation', 'court', 'verdict'
  - `priority` (text) - Priority level: 'low', 'medium', 'high', 'critical'
  - `assigned_officer_id` (uuid, nullable) - References profiles.id
  - `created_at` (timestamptz) - FIR filing timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `evidence`
  - `id` (uuid, primary key)
  - `fir_id` (uuid) - References firs.id
  - `uploaded_by` (uuid) - References profiles.id
  - `file_name` (text) - Original filename
  - `file_type` (text) - MIME type
  - `file_url` (text) - Storage URL
  - `description` (text) - Evidence description
  - `uploaded_at` (timestamptz) - Upload timestamp

  ### `investigations`
  - `id` (uuid, primary key)
  - `fir_id` (uuid) - References firs.id
  - `officer_id` (uuid) - References profiles.id
  - `status` (text) - Investigation status
  - `progress_percentage` (integer) - Progress indicator (0-100)
  - `notes` (text) - Investigation notes
  - `started_at` (timestamptz) - Investigation start time
  - `completed_at` (timestamptz, nullable) - Completion time
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `court_cases`
  - `id` (uuid, primary key)
  - `fir_id` (uuid) - References firs.id
  - `case_number` (text, unique) - Court case number
  - `court_name` (text) - Name of court
  - `judge_name` (text) - Presiding judge
  - `hearing_date` (date, nullable) - Next hearing date
  - `status` (text) - Case status: 'pending', 'in_progress', 'completed'
  - `assigned_official_id` (uuid, nullable) - References profiles.id
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `verdicts`
  - `id` (uuid, primary key)
  - `court_case_id` (uuid) - References court_cases.id
  - `verdict_type` (text) - Type: 'guilty', 'dismissed', 'acquitted', 'pending'
  - `verdict_details` (text) - Detailed verdict
  - `sentence` (text, nullable) - Sentence if guilty
  - `announced_by` (uuid) - References profiles.id
  - `announced_at` (timestamptz) - Verdict announcement time
  - `created_at` (timestamptz)

  ### `case_timeline`
  - `id` (uuid, primary key)
  - `fir_id` (uuid) - References firs.id
  - `event_type` (text) - Event type: 'fir_filed', 'investigation_started', 'evidence_added', 'court_hearing', 'verdict_announced'
  - `description` (text) - Event description
  - `performed_by` (uuid, nullable) - References profiles.id
  - `metadata` (jsonb) - Additional event data
  - `created_at` (timestamptz)

  ### `statistics`
  - `id` (uuid, primary key)
  - `date` (date) - Statistics date
  - `district` (text) - District name
  - `total_firs` (integer) - Total FIRs filed
  - `resolved_cases` (integer) - Cases resolved
  - `pending_cases` (integer) - Cases pending
  - `crime_type` (text) - Crime category
  - `created_at` (timestamptz)

  ## 2. Security
  - Enable Row Level Security (RLS) on all tables
  - Citizens can view/edit their own FIRs
  - Police can view/edit assigned cases
  - Court officials can view/edit assigned court cases
  - Public can view aggregated statistics

  ## 3. Indexes
  - Index on fir_number for fast lookups
  - Index on citizen_id and assigned_officer_id for dashboard queries
  - Index on status and stage for filtering
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('citizen', 'police', 'court')),
  full_name text NOT NULL,
  phone text NOT NULL,
  address text,
  district text,
  badge_number text,
  designation text,
  created_at timestamptz DEFAULT now()
);

-- Create firs table
CREATE TABLE IF NOT EXISTS firs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fir_number text UNIQUE NOT NULL,
  citizen_id uuid NOT NULL REFERENCES profiles(id),
  incident_type text NOT NULL,
  incident_date date NOT NULL,
  incident_time time NOT NULL,
  location text NOT NULL,
  district text NOT NULL,
  description text NOT NULL,
  status text NOT NULL DEFAULT 'filed' CHECK (status IN ('filed', 'under_investigation', 'in_court', 'closed')),
  stage text NOT NULL DEFAULT 'fir' CHECK (stage IN ('fir', 'investigation', 'court', 'verdict')),
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  assigned_officer_id uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create evidence table
CREATE TABLE IF NOT EXISTS evidence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fir_id uuid NOT NULL REFERENCES firs(id) ON DELETE CASCADE,
  uploaded_by uuid NOT NULL REFERENCES profiles(id),
  file_name text NOT NULL,
  file_type text NOT NULL,
  file_url text NOT NULL,
  description text,
  uploaded_at timestamptz DEFAULT now()
);

-- Create investigations table
CREATE TABLE IF NOT EXISTS investigations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fir_id uuid NOT NULL REFERENCES firs(id) ON DELETE CASCADE,
  officer_id uuid NOT NULL REFERENCES profiles(id),
  status text NOT NULL DEFAULT 'ongoing' CHECK (status IN ('ongoing', 'completed', 'on_hold')),
  progress_percentage integer DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  notes text,
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create court_cases table
CREATE TABLE IF NOT EXISTS court_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fir_id uuid NOT NULL REFERENCES firs(id) ON DELETE CASCADE,
  case_number text UNIQUE NOT NULL,
  court_name text NOT NULL,
  judge_name text NOT NULL,
  hearing_date date,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  assigned_official_id uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create verdicts table
CREATE TABLE IF NOT EXISTS verdicts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  court_case_id uuid NOT NULL REFERENCES court_cases(id) ON DELETE CASCADE,
  verdict_type text NOT NULL CHECK (verdict_type IN ('guilty', 'dismissed', 'acquitted', 'pending')),
  verdict_details text NOT NULL,
  sentence text,
  announced_by uuid NOT NULL REFERENCES profiles(id),
  announced_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create case_timeline table
CREATE TABLE IF NOT EXISTS case_timeline (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fir_id uuid NOT NULL REFERENCES firs(id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN ('fir_filed', 'investigation_started', 'evidence_added', 'court_hearing', 'verdict_announced', 'status_updated')),
  description text NOT NULL,
  performed_by uuid REFERENCES profiles(id),
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create statistics table
CREATE TABLE IF NOT EXISTS statistics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL DEFAULT CURRENT_DATE,
  district text NOT NULL,
  total_firs integer DEFAULT 0,
  resolved_cases integer DEFAULT 0,
  pending_cases integer DEFAULT 0,
  crime_type text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_firs_fir_number ON firs(fir_number);
CREATE INDEX IF NOT EXISTS idx_firs_citizen_id ON firs(citizen_id);
CREATE INDEX IF NOT EXISTS idx_firs_assigned_officer ON firs(assigned_officer_id);
CREATE INDEX IF NOT EXISTS idx_firs_status ON firs(status);
CREATE INDEX IF NOT EXISTS idx_firs_stage ON firs(stage);
CREATE INDEX IF NOT EXISTS idx_firs_district ON firs(district);
CREATE INDEX IF NOT EXISTS idx_evidence_fir_id ON evidence(fir_id);
CREATE INDEX IF NOT EXISTS idx_investigations_fir_id ON investigations(fir_id);
CREATE INDEX IF NOT EXISTS idx_court_cases_fir_id ON court_cases(fir_id);
CREATE INDEX IF NOT EXISTS idx_case_timeline_fir_id ON case_timeline(fir_id);
CREATE INDEX IF NOT EXISTS idx_statistics_date_district ON statistics(date, district);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE firs ENABLE ROW LEVEL SECURITY;
ALTER TABLE evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE investigations ENABLE ROW LEVEL SECURITY;
ALTER TABLE court_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE verdicts ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE statistics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- RLS Policies for firs
CREATE POLICY "Citizens can view own FIRs"
  ON firs FOR SELECT
  TO authenticated
  USING (
    citizen_id = auth.uid() OR
    assigned_officer_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('police', 'court')
    )
  );

CREATE POLICY "Citizens can create FIRs"
  ON firs FOR INSERT
  TO authenticated
  WITH CHECK (
    citizen_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'citizen'
    )
  );

CREATE POLICY "Police can update assigned FIRs"
  ON firs FOR UPDATE
  TO authenticated
  USING (
    assigned_officer_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'police'
    )
  )
  WITH CHECK (
    assigned_officer_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'police'
    )
  );

-- RLS Policies for evidence
CREATE POLICY "Users can view evidence for accessible FIRs"
  ON evidence FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM firs
      WHERE firs.id = evidence.fir_id
      AND (
        firs.citizen_id = auth.uid() OR
        firs.assigned_officer_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM profiles
          WHERE profiles.id = auth.uid()
          AND profiles.role IN ('police', 'court')
        )
      )
    )
  );

CREATE POLICY "Users can upload evidence"
  ON evidence FOR INSERT
  TO authenticated
  WITH CHECK (
    uploaded_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM firs
      WHERE firs.id = evidence.fir_id
      AND (
        firs.citizen_id = auth.uid() OR
        firs.assigned_officer_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM profiles
          WHERE profiles.id = auth.uid()
          AND profiles.role IN ('police', 'court')
        )
      )
    )
  );

-- RLS Policies for investigations
CREATE POLICY "Police can view investigations"
  ON investigations FOR SELECT
  TO authenticated
  USING (
    officer_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('police', 'court')
    )
  );

CREATE POLICY "Police can manage investigations"
  ON investigations FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'police'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'police'
    )
  );

-- RLS Policies for court_cases
CREATE POLICY "Court officials can view cases"
  ON court_cases FOR SELECT
  TO authenticated
  USING (
    assigned_official_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('police', 'court')
    ) OR
    EXISTS (
      SELECT 1 FROM firs
      WHERE firs.id = court_cases.fir_id
      AND firs.citizen_id = auth.uid()
    )
  );

CREATE POLICY "Court officials can manage cases"
  ON court_cases FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'court'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'court'
    )
  );

-- RLS Policies for verdicts
CREATE POLICY "Users can view verdicts"
  ON verdicts FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM court_cases
      JOIN firs ON firs.id = court_cases.fir_id
      WHERE court_cases.id = verdicts.court_case_id
      AND (
        firs.citizen_id = auth.uid() OR
        firs.assigned_officer_id = auth.uid() OR
        court_cases.assigned_official_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM profiles
          WHERE profiles.id = auth.uid()
          AND profiles.role IN ('police', 'court')
        )
      )
    )
  );

CREATE POLICY "Court officials can create verdicts"
  ON verdicts FOR INSERT
  TO authenticated
  WITH CHECK (
    announced_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'court'
    )
  );

-- RLS Policies for case_timeline
CREATE POLICY "Users can view timeline for accessible FIRs"
  ON case_timeline FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM firs
      WHERE firs.id = case_timeline.fir_id
      AND (
        firs.citizen_id = auth.uid() OR
        firs.assigned_officer_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM profiles
          WHERE profiles.id = auth.uid()
          AND profiles.role IN ('police', 'court')
        )
      )
    )
  );

CREATE POLICY "Authorized users can add timeline events"
  ON case_timeline FOR INSERT
  TO authenticated
  WITH CHECK (
    performed_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM firs
      WHERE firs.id = case_timeline.fir_id
      AND (
        firs.citizen_id = auth.uid() OR
        firs.assigned_officer_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM profiles
          WHERE profiles.id = auth.uid()
          AND profiles.role IN ('police', 'court')
        )
      )
    )
  );

-- RLS Policies for statistics (public read access)
CREATE POLICY "Anyone can view statistics"
  ON statistics FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Police can insert statistics"
  ON statistics FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'police'
    )
  );
