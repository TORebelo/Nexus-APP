
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { User } from '../types';

export const authService = {
  signIn: async (email: string, password: string): Promise<{ user: User | null; error: string | null }> => {
    if (!isSupabaseConfigured) {
      return { 
        user: null, 
        error: 'Supabase não configurado.' 
      };
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) return { user: null, error: authError.message };
      if (!authData.user) return { user: null, error: 'User data not found.' };

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select(`*, tenants ( name )`)
        .eq('id', authData.user.id)
        .single();

      if (profileError || !profile || !profile.tenant_id) {
        await supabase.auth.signOut();
        return { 
          user: null, 
          error: 'Acesso negado. Perfil não encontrado.' 
        };
      }

      const user: User = {
        id: authData.user.id,
        email: authData.user.email!,
        role: profile.role || 'STAFF',
        tenant_id: profile.tenant_id, // Mantido como string (UUID)
        contact_id: profile.contact_id, // Mantido como string (UUID)
        tenant_name: profile.tenants?.name,
        first_name: profile.first_name
      };

      // Registo de Auditoria: Login (Nova Funcionalidade)
      try {
        await supabase.from('audit_logs').insert({
          tenant_id: user.tenant_id,
          actor_id: user.id,
          contact_id: user.contact_id,
          action: 'LOGIN',
          details: { 
            summary: `Successful authorization for operator: ${user.email}`,
            platform: 'NEXUS_COMMAND',
            ip_check: 'authorized_node',
            timestamp: new Date().toISOString()
          }
        });
      } catch (auditErr) {
        console.warn("Security audit logging failed, but session was authorized.", auditErr);
      }

      localStorage.setItem('nexus_session', JSON.stringify(user));
      return { user, error: null };
    } catch (err) {
      return { user: null, error: 'Erro de autenticação.' };
    }
  },

  getCurrentUser: async (): Promise<User | null> => {
    if (!isSupabaseConfigured) return null;
    const saved = localStorage.getItem('nexus_session');
    if (saved) return JSON.parse(saved);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return null;

      const { data: profile } = await supabase
        .from('profiles')
        .select('*, tenants(name)')
        .eq('id', session.user.id)
        .single();

      if (!profile) return null;

      const user: User = {
        id: session.user.id,
        email: session.user.email!,
        role: profile.role,
        tenant_id: profile.tenant_id,
        contact_id: profile.contact_id,
        tenant_name: profile.tenants?.name,
        first_name: profile.first_name
      };
      
      localStorage.setItem('nexus_session', JSON.stringify(user));
      return user;
    } catch (e) {
      return null;
    }
  },

  signOut: async () => {
    if (isSupabaseConfigured) await supabase.auth.signOut();
    localStorage.removeItem('nexus_session');
  }
};
