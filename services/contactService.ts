
import { supabase } from '../lib/supabase';
import { Contact } from '../types';

export const contactService = {
  async getContacts(tenantId: string, searchTerm?: string): Promise<Contact[]> {
    let query = supabase
      .from('contacts')
      .select('*')
      .eq('tenant_id', tenantId)
      .order('name', { ascending: true });

    if (searchTerm && searchTerm.trim() !== '') {
      query = query.or(`name.ilike.%${searchTerm}%,identifiers->>email.ilike.%${searchTerm}%`);
    }

    const { data, error } = await query;
    if (error) throw error;
    return (data || []) as Contact[];
  },

  async createContact(contactData: Partial<Contact>, actorId: string, tenantId: string): Promise<Contact | null> {
    const { data, error } = await supabase
      .from('contacts')
      .insert({
        ...contactData,
        tenant_id: tenantId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) return null;

    await supabase.from('audit_logs').insert({
      tenant_id: tenantId,
      actor_id: actorId,
      contact_id: data.id,
      action: 'CREATE_CONTACT',
      details: { summary: `Created entity: ${data.name}` }
    });

    return data as Contact;
  },

  async updateContact(id: string, updates: Partial<Contact>, actorId: string, tenantId: string): Promise<boolean> {
    const { id: _, tenant_id: __, created_at: ___, updated_at: ____, ...cleanUpdates } = updates as any;
    const { error } = await supabase
      .from('contacts')
      .update({ ...cleanUpdates, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) return false;

    await supabase.from('audit_logs').insert({
      tenant_id: tenantId,
      actor_id: actorId,
      contact_id: id,
      action: 'UPDATE_CONTACT',
      details: { summary: `Updated entity ${id}` }
    });

    return true;
  },

  async deleteContact(id: string, actorId: string, tenantId: string): Promise<boolean> {
    const { error } = await supabase
      .from('contacts')
      .delete()
      .eq('id', id);

    if (error) return false;

    await supabase.from('audit_logs').insert({
      tenant_id: tenantId,
      actor_id: actorId,
      contact_id: id,
      action: 'DELETE_CONTACT',
      details: { summary: `Deleted entity ${id}` }
    });

    return true;
  }
};
