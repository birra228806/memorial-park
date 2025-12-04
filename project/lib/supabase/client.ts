import { createClient } from '@supabase/supabase-js';
import { Database } from './database.types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Memorial = Database['public']['Tables']['memorials']['Row'];
export type Tribute = Database['public']['Tables']['tributes']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type Purchase = Database['public']['Tables']['purchases']['Row'];
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Visit = Database['public']['Tables']['visits']['Row'];
export type ChatMessage = Database['public']['Tables']['chat_messages']['Row'];
