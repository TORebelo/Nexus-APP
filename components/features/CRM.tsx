
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Search, UserPlus, Filter, X, Phone, Mail, 
  ChevronRight, Building2, 
  CheckCircle2, Edit3, Trash2, Globe, User, 
  Loader2, ExternalLink, Hash, MessageCircle, MoreVertical
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { User as AppUser, Contact } from '../../types';
import { contactService } from '../../services/contactService';

const TYPE_COLORS: Record<string, string> = {
  'CLIENT': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  'SUPPLIER': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  'PARTNER': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'INTERNAL': 'bg-zinc-800 text-zinc-400 border-zinc-700',
};

const EditInput = ({ label, value, onChange, placeholder, icon: Icon, type = "text" }: any) => (
  <div className="space-y-1.5 group">
    <div className="flex items-center gap-2 ml-1">
      {Icon && <Icon size={10} className="text-zinc-600 group-focus-within:text-emerald-500 transition-colors" />}
      <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">{label}</label>
    </div>
    <input 
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-zinc-800"
    />
  </div>
);

const CRM: React.FC<{ user: AppUser; hideHeader?: boolean }> = ({ user, hideHeader = false }) => {
  const { t } = useLanguage();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editBuffer, setEditBuffer] = useState<Partial<Contact>>({});
  const [confirmPopup, setConfirmPopup] = useState<{ type: 'EDIT' | 'DELETE' | 'CREATE', id?: string } | null>(null);
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedTerm(inputValue), 300);
    return () => clearTimeout(timer);
  }, [inputValue]);

  // Auto-dismiss notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await contactService.getContacts(user.tenant_id, debouncedTerm);
      setContacts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user.tenant_id, debouncedTerm]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const openAdd = () => {
    setEditBuffer({
      type: 'CLIENT',
      name: '',
      identifiers: { email: '', phone: '', vat: '', nif: '', iban: '' },
      data: { role: '', notes: '', segment: '', value: '€0,00' }
    });
    setIsAdding(true);
    setIsEditing(true);
  };

  const handleAction = async () => {
    if (confirmPopup?.type === 'CREATE') {
      const newContact = await contactService.createContact(editBuffer, user.id, user.tenant_id);
      if (newContact) {
        setContacts(prev => [newContact, ...prev]);
        setNotification({ message: 'Entity created successfully', type: 'success' });
        closePanel();
      }
    } else if (confirmPopup?.type === 'EDIT' && selectedContact) {
      const success = await contactService.updateContact(selectedContact.id, editBuffer, user.id, user.tenant_id);
      if (success) {
        setContacts(prev => prev.map(c => c.id === selectedContact.id ? { ...c, ...editBuffer } : c));
        setNotification({ message: 'Entity updated successfully', type: 'success' });
        setIsEditing(false);
      }
    } else if (confirmPopup?.type === 'DELETE' && confirmPopup.id) {
      const success = await contactService.deleteContact(confirmPopup.id, user.id, user.tenant_id);
      if (success) {
        setContacts(prev => prev.filter(c => c.id !== confirmPopup.id));
        setSelectedContact(null);
        setNotification({ message: 'Entity deleted successfully', type: 'success' });
      }
    }
    setConfirmPopup(null);
  };

  const closePanel = () => {
    setIsEditing(false);
    setIsAdding(false);
    setSelectedContact(null);
  };

  return (
    <div className="animate-fade-in flex flex-col h-full bg-[#121214] overflow-hidden relative">
      {notification && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] animate-fade-in-up">
           <div className={`px-6 py-3 rounded-xl border flex items-center gap-3 shadow-2xl ${
             notification.type === 'success' 
               ? 'bg-zinc-800 border-zinc-700 text-emerald-500' 
               : 'bg-zinc-800 border-zinc-700 text-rose-500'
           }`}>
              <CheckCircle2 size={18} className={notification.type === 'success' ? 'text-emerald-500' : 'text-rose-500'} />
              <span className="text-sm font-bold">{notification.message}</span>
           </div>
        </div>
      )}

      {!hideHeader && (
        <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
          <div>
            <h1 className="text-xl font-bold text-zinc-100 tracking-tight">{t('crmHeader')}</h1>
          </div>
          <div className="flex flex-col items-end">
             <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
             <span className="text-sm font-mono font-bold text-white">4,250</span>
          </div>
        </header>
      )}

      <div className={`flex flex-col flex-1 min-h-0 px-8 lg:px-10 py-8 space-y-4 overflow-hidden ${hideHeader ? 'pt-2' : ''}`}>
        <div className="flex items-center justify-between gap-4 shrink-0 bg-zinc-900/30 p-2 rounded-lg border border-zinc-800/50 backdrop-blur-sm shadow-2xl">
          <div className="flex-1 relative max-w-md">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 ${loading ? 'text-zinc-400 animate-pulse' : 'text-zinc-600'}`} size={16} />
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t('searchCms')} 
              className="w-full bg-transparent border-none rounded-md py-2.5 pl-10 pr-4 text-zinc-200 focus:outline-none text-sm transition-all placeholder:text-zinc-700"
            />
          </div>
          <div className="flex items-center gap-2 pr-2">
             <button className="flex items-center gap-2 px-3 py-2 text-zinc-500 hover:text-white transition-all border border-transparent hover:border-zinc-800 rounded-md text-[10px] font-black uppercase tracking-widest">
                <Filter size={14} /> {t('filter')}
             </button>
             <div className="w-px h-6 bg-zinc-800/50 mx-1" />
             <button onClick={openAdd} className="bg-zinc-100 hover:bg-white text-zinc-950 px-4 py-2 rounded-md text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-xl active:scale-95">
                <UserPlus size={14} strokeWidth={3} /> {t('newContact')}
             </button>
          </div>
        </div>

        <div className="flex-1 bg-zinc-900/40 border border-zinc-800 rounded-xl shadow-3xl overflow-hidden flex flex-col min-h-0">
           <div className="flex-1 overflow-y-auto custom-scrollbar">
             <table className="w-full text-left border-collapse table-fixed">
               <thead>
                 <tr className="text-zinc-600 text-[10px] font-black uppercase tracking-widest border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-md sticky top-0 z-10">
                   <th className="px-6 py-3 w-[280px]">{t('entity')}</th>
                   <th className="px-6 py-3 w-[200px]">Contacts</th>
                   <th className="px-6 py-3 w-[150px]">{t('tags')}</th>
                   <th className="px-6 py-3 w-[150px]">{t('entityValue')}</th>
                   <th className="px-6 py-3 text-right w-[60px]"></th>
                 </tr>
               </thead>
               <tbody className="text-sm">
                 {loading && contacts.length === 0 ? (
                   [...Array(5)].map((_, i) => <tr key={i} className="animate-pulse border-b border-zinc-800/30"><td colSpan={5} className="px-6 py-4 h-12" /></tr>)
                 ) : contacts.length === 0 ? (
                   <tr><td colSpan={5} className="px-6 py-12 text-center text-zinc-600 italic">No entities found.</td></tr>
                 ) : (
                   contacts.map((contact) => (
                     <tr key={contact.id} onClick={() => setSelectedContact(contact)} className="border-b border-zinc-800/30 hover:bg-zinc-800/50 transition-all cursor-pointer group">
                       <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                             <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black border shrink-0 ${TYPE_COLORS[contact.type]}`}>
                               {contact.name.substring(0, 2).toUpperCase()}
                             </div>
                             <div className="min-w-0">
                              <span className="text-zinc-100 font-bold tracking-tight block text-sm group-hover:text-white truncate">{contact.name}</span>
                              <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest truncate block">{contact.data.role}</span>
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-3">
                          <div className="flex flex-col gap-1.5 min-w-0">
                             <div className="flex items-center gap-2 text-zinc-500 font-medium group-hover:text-zinc-300 truncate text-xs">
                               <Mail size={12} className="text-zinc-700 shrink-0" /> {contact.identifiers.email}
                             </div>
                          </div>
                       </td>
                       <td className="px-6 py-3">
                          <span className={`px-2 py-0.5 rounded-sm text-[9px] font-black uppercase tracking-widest border whitespace-nowrap ${TYPE_COLORS[contact.type]}`}>
                            {contact.type}
                          </span>
                       </td>
                       <td className="px-6 py-3">
                          <span className="text-zinc-300 font-mono font-bold text-xs">{contact.data.value || '-'}</span>
                       </td>
                       <td className="px-6 py-3 text-right">
                          <MoreVertical size={14} className="text-zinc-700 group-hover:text-white" />
                       </td>
                     </tr>
                   ))
                 )}
               </tbody>
             </table>
           </div>
        </div>
      </div>

      {/* Profile Detail Sheet */}
      {(selectedContact || isAdding) && (
        <>
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[60] animate-fade-in" onClick={closePanel} />
          <div className="fixed top-0 right-0 h-full w-full max-w-md bg-zinc-900 border-l border-zinc-800 z-[70] shadow-3xl flex flex-col animate-fade-in-right">
            <header className="p-10 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 backdrop-blur-xl shrink-0">
               <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-lg flex items-center justify-center text-lg font-black border shadow-2xl ${TYPE_COLORS[isEditing ? (editBuffer.type || 'CLIENT') : selectedContact?.type || 'CLIENT']}`}>
                    {(isEditing ? editBuffer.name : selectedContact?.name)?.substring(0,2).toUpperCase() || '?'}
                  </div>
                  <h2 className="text-xl font-bold text-white tracking-tight">{isAdding ? 'New Entity' : 'Profile Detail'}</h2>
               </div>
               <button onClick={closePanel} className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 hover:text-white transition-all"><X size={20}/></button>
            </header>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
               {isEditing ? (
                 <div className="space-y-8">
                    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800/50 space-y-5 shadow-inner">
                       <EditInput label="Legal Name" value={editBuffer.name || ''} onChange={(e: any) => setEditBuffer({ ...editBuffer, name: e.target.value })} />
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                             <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-1">Type</label>
                             <select className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-4 py-3 text-xs font-bold text-zinc-400 focus:outline-none" value={editBuffer.type || 'CLIENT'} onChange={e => setEditBuffer({ ...editBuffer, type: e.target.value as any })}>
                                <option value="CLIENT">CLIENT</option><option value="PARTNER">PARTNER</option><option value="SUPPLIER">SUPPLIER</option>
                             </select>
                          </div>
                          <EditInput label="Segment" value={editBuffer.data?.segment || ''} onChange={(e: any) => setEditBuffer({ ...editBuffer, data: { ...editBuffer.data, segment: e.target.value } } as any)} />
                       </div>
                    </div>
                    <EditInput label="Email" value={editBuffer.identifiers?.email || ''} onChange={(e: any) => setEditBuffer({ ...editBuffer, identifiers: { ...editBuffer.identifiers, email: e.target.value } } as any)} />
                 </div>
               ) : selectedContact && (
                 <div className="space-y-8">
                    <div className="bg-zinc-950 p-10 rounded-xl border border-zinc-800 text-center shadow-2xl">
                       <h3 className="text-3xl font-black text-white mb-2 tracking-tighter">{selectedContact.name}</h3>
                       <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">{selectedContact.data.role}</span>
                    </div>
                    <div className="space-y-4">
                       <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center gap-4">
                          <Mail size={20} className="text-zinc-600" />
                          <div><p className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest">Global Link</p><p className="text-sm text-white">{selectedContact.identifiers.email}</p></div>
                       </div>
                    </div>
                 </div>
               )}
            </div>

            <footer className="p-10 border-t border-zinc-800 bg-zinc-950/80 backdrop-blur-md shrink-0 flex gap-4">
               {isEditing ? (
                 <button onClick={() => setConfirmPopup({ type: isAdding ? 'CREATE' : 'EDIT' })} className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-5 rounded-lg text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-xl">Commit Changes</button>
               ) : (
                 <>
                   <button onClick={() => { setEditBuffer({ ...selectedContact }); setIsEditing(true); }} className="flex-1 bg-zinc-100 hover:bg-white text-zinc-950 py-5 rounded-lg text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-xl">Modify Identity</button>
                   <button onClick={() => setConfirmPopup({ type: 'DELETE', id: selectedContact!.id })} className="p-5 bg-zinc-900 border border-zinc-800 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"><Trash2 size={22} /></button>
                 </>
               )}
            </footer>
          </div>
        </>
      )}

      {confirmPopup && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-fade-in">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setConfirmPopup(null)} />
           <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-xl p-10 relative z-10 shadow-3xl text-center">
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tighter">Are you sure?</h3>
              <p className="text-sm text-zinc-500 mb-10 leading-relaxed font-medium">This transaction will update the universal commercial records.</p>
              <div className="flex flex-col gap-3">
                 <button onClick={handleAction} className={`w-full py-5 rounded-lg font-black uppercase tracking-[0.2em] text-[11px] transition-all ${confirmPopup.type === 'DELETE' ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'}`}>Confirm Action</button>
                 <button onClick={() => setConfirmPopup(null)} className="w-full py-5 bg-zinc-800 text-zinc-400 rounded-lg font-black uppercase tracking-[0.2em] text-[11px]">Discard</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default CRM;
