import { createClient } from "@supabase/supabase-js";

// url dan key supabase di ambil dari env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl,supabaseAnonKey);