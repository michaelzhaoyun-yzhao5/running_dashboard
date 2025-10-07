import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface TeamMember {
  id: string;
  name: string;
  created_at: string;
}

export interface Run {
  id: string;
  team_member_id: string;
  distance_km: number;
  run_date: string;
  duration_minutes: number | null;
  time_of_day: 'am' | 'pm' | null;
  created_at: string;
}
