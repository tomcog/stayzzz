import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey,
  // No sign-in here. ParkPal uses the same Supabase project and shares the
  // tomcoggia.com origin, so without this its stored session would be picked up.
  { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
);
