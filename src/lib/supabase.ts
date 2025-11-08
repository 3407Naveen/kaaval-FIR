import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserRole = 'citizen' | 'police' | 'court';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  phone: string;
  address?: string;
  district?: string;
  badge_number?: string;
  designation?: string;
  created_at: string;
}

export interface FIR {
  id: string;
  fir_number: string;
  citizen_id: string;
  incident_type: string;
  incident_date: string;
  incident_time: string;
  location: string;
  district: string;
  description: string;
  status: 'filed' | 'under_investigation' | 'in_court' | 'closed';
  stage: 'fir' | 'investigation' | 'court' | 'verdict';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assigned_officer_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Evidence {
  id: string;
  fir_id: string;
  uploaded_by: string;
  file_name: string;
  file_type: string;
  file_url: string;
  description?: string;
  uploaded_at: string;
}

export interface TimelineEvent {
  id: string;
  fir_id: string;
  event_type: 'fir_filed' | 'investigation_started' | 'evidence_added' | 'court_hearing' | 'verdict_announced' | 'status_updated';
  description: string;
  performed_by?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}
