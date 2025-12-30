import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

/**
 * CONFIGURAÇÃO DO SUPABASE
 * 
 * Credenciais configuradas diretamente conforme solicitado.
 */
const supabaseUrl = (process.env as any).NEXT_PUBLIC_SUPABASE_URL || 'https://jqavwxhopcgehmszoejj.supabase.co';
const supabaseAnonKey = (process.env as any).NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_95tZQpB3C0yL0Qj2rHEEKA_WNE-onDk';

/**
 * Validação de configuração:
 * Verifica se os valores reais estão presentes.
 */
export const isSupabaseConfigured = 
  supabaseUrl !== 'https://your-project-id.supabase.co' && 
  supabaseAnonKey !== 'your-anon-key' &&
  supabaseUrl.includes('jqavwxhopcgehmszoejj');

// Inicializa o cliente do Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
