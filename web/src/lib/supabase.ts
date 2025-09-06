import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL!;
const anon = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(url, anon);

// Server client with service role (dev/admin use only)
export const supabaseAdmin = process.env.SUPABASE_SERVICE_ROLE
  ? createClient(url, process.env.SUPABASE_SERVICE_ROLE, { auth: { persistSession: false } })
  : null as any;
