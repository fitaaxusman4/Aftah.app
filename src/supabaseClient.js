import { createClient } from "@supabase/supabase-js";

// ==========================================================
// PASTE YOUR SUPABASE CREDENTIALS HERE 👇
// Feel free to replace the URL and public key below with your own.
// ==========================================================
const SUPABASE_URL = "https://brjrxvundsfcrisibtoq.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_0ZZ_c6KO8pp1DvQgrdCEqQ_Junirasd";

// Export the single Supabase client for use throughout the application
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY);
