import React, { useState } from 'react';
import { Search, UserPlus, Filter, MoreVertical, X, Phone, Mail, ExternalLink } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface Contact {
  id: number;
  name: string;
  email: string;
  tags: string[];
  value: string;
  company: string;
}

const contacts: Contact[] = [
  { id: 1, name: 'Alice Silva', email: 'alice@nexus.ai', tags: ['Client', 'Vip'], value: '€12,500', company: 'Nexus AI' },
  { id: 2, name: 'Bruno Santos', email: 'bruno@partner.pt', tags: ['Supplier'], value: '-', company: 'Partner PT' },
  { id: 3, name: 'Carla Dias', email: 'carla@startup.io', tags: ['Opportunity', 'Hot'], value: '€4,000', company: 'Startup IO' },
  { id: 4, name: 'Daniel Ramos', email: 'daniel@corp.com', tags: ['Lead'], value: '-', company: 'Corp Com' },
  { id: 5, name: 'Eva Mendes', email: 'eva@design.co', tags: ['Partner'], value: '€8,200', company: 'Design Co' },
];

const CRM: React.FC = () => {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const { t } = useLanguage();

  return (
    <div className="h-full flex flex-col bg-zinc-950 animate-fade-in overflow-hidden relative">
      <header className="p-6 lg:px-10 lg:pt-10 lg:pb-6 shrink-0">
        <h1 className="text-2xl lg:text-3xl font-bold text-zinc-100 mb-1">{t('crmHeader')}</h1>
        <p className="text-zinc-500 text-sm">{t('crmSubheader')}</p>
      </header>

      <div className="flex-1 overflow-hidden px-6 lg:px-10 pb-6 flex flex-col space-y-4">
        {/* Integrated CRM Action Bar */}
        <div className="flex items-center justify-between gap-4 shrink-0 bg-zinc-900/30 p-2 rounded-2xl border border-zinc-800/50 backdrop-blur-sm">
          <div className="flex-1 relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-700" size={16} />
            <input 
              type="text" 
              placeholder={t('searchCms')} 
              className="w-full bg-transparent border-none rounded-xl py-2 pl-12 pr-4 text-zinc-300 focus:outline-none focus:ring-1 focus:ring-zinc-700 text-sm transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-zinc-500 hover:text-white transition-colors border border-transparent hover:border-zinc-800 rounded-xl">
              <Filter size={18} />
            </button>
            <div className="w-px h-6 bg-zinc-800 mx-1" />
            <button className="bg-zinc-100 hover:bg-white text-zinc-950 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg active:scale-95">
              <UserPlus size={14} strokeWidth={3} /> {t('newContact')}
            </button>
          </div>
        </div>

        <div className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col">
           <div className="overflow-y-auto scrollbar-hide">
             <table className="w-full text-left">
               <thead>
                 <tr className="text-zinc-600 text-[10px] font-black uppercase tracking-widest border-b border-zinc-800 sticky top-0 bg-zinc-900 z-10">
                   <th className="px-8 py-6">{t('entity')}</th>
                   <th className="px-8 py-6">{t('email')}</th>
                   <th className="px-8 py-6">{t('tags')}</th>
                   <th className="px-8 py-6">{t('contract')}</th>
                   <th className="px-8 py-6"></th>
                 </tr>
               </thead>
               <tbody className="text-sm">
                 {contacts.map((contact) => (
                   <tr 
                    key={contact.id} 
                    onClick={() => setSelectedContact(contact)}
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-all cursor-pointer group"
                   >
                     <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center text-[10px] font-black text-zinc-500 border border-zinc-700 group-hover:border-zinc-500 transition-colors">
                             {contact.name.split(' ').map(n => n[0]).join('')}
                           </div>
                           <span className="text-zinc-200 font-bold tracking-tight">{contact.name}</span>
                        </div>
                     </td>
                     <td className="px-8 py-6 text-zinc-500 font-medium group-hover:text-zinc-300 transition-colors">{contact.email}</td>
                     <td className="px-8 py-6">
                        <div className="flex flex-wrap gap-1.5">
                           {contact.tags.map(tag => (
                             <span key={tag} className="px-2 py-0.5 bg-zinc-950 text-zinc-500 border border-zinc-800 rounded-md text-[9px] font-black uppercase tracking-tighter">
                               {tag}
                             </span>
                           ))}
                        </div>
                     </td>
                     <td className="px-8 py-6 text-zinc-300 font-mono text-xs">{contact.value}</td>
                     <td className="px-8 py-6 text-right">
                        <MoreVertical size={14} className="text-zinc-800 group-hover:text-zinc-400" />
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedContact && (
        <>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in" onClick={() => setSelectedContact(null)} />
          <div className="absolute top-0 right-0 h-full w-full max-w-sm bg-zinc-900 border-l border-zinc-800 z-50 shadow-2xl p-8 flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">{t('profileSheet')}</h2>
              <button onClick={() => setSelectedContact(null)} className="p-2 bg-zinc-800 rounded-xl hover:bg-zinc-700 text-zinc-400 transition-all"><X size={18} /></button>
            </div>
            
            <div className="flex flex-col items-center mb-10">
               <div className="w-24 h-24 rounded-[2rem] bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl font-black text-zinc-200 mb-4 shadow-2xl">
                 {selectedContact.name.split(' ').map(n => n[0]).join('')}
               </div>
               <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{selectedContact.name}</h3>
               <p className="text-zinc-500 text-sm">{selectedContact.company}</p>
            </div>

            <div className="space-y-6">
               <div className="grid grid-cols-1 gap-2">
                 <button className="w-full flex items-center gap-3 bg-zinc-950 hover:bg-zinc-800 p-4 rounded-2xl border border-zinc-800 text-sm text-zinc-300 transition-all group">
                    <Mail size={16} className="text-zinc-600 group-hover:text-zinc-400" />
                    {selectedContact.email}
                 </button>
                 <button className="w-full flex items-center gap-3 bg-zinc-950 hover:bg-zinc-800 p-4 rounded-2xl border border-zinc-800 text-sm text-zinc-300 transition-all group">
                    <Phone size={16} className="text-zinc-600 group-hover:text-zinc-400" />
                    +351 912 345 678
                 </button>
               </div>

               <div className="bg-zinc-950 p-6 rounded-[2rem] border border-zinc-800 space-y-4">
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-600">{t('ltv')}</p>
                    <ExternalLink size={12} className="text-zinc-700" />
                  </div>
                  <p className="text-4xl font-bold text-white font-mono tracking-tight">{selectedContact.value === '-' ? '€0,00' : selectedContact.value}</p>
               </div>
            </div>

            <div className="mt-auto pt-8 flex gap-3">
              <button className="flex-1 bg-zinc-100 hover:bg-white text-zinc-950 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all active:scale-95">{t('editProfile')}</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CRM;