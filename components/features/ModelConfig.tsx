
import React, { useState, useEffect } from 'react';
import { Save, Building2, User, Target, Users, ArrowLeft, FileText, CheckCircle2, Search } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { authService } from '../../services/authService';

const ModelConfig: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  
  // Strategic Context State
  const [companyInfo, setCompanyInfo] = useState('');
  const [personalInfo, setPersonalInfo] = useState('');
  const [strategicFocus, setStrategicFocus] = useState('');
  const [tone, setTone] = useState('professional');
  const [language, setLanguage] = useState('pt-PT');
  
  const [loadingConfig, setLoadingConfig] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Contact Modal State
  const [isContactModalOpen, setContactModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [contacts, setContacts] = useState<any[]>([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Load user
  useEffect(() => {
    authService.getCurrentUser().then(setUser);
  }, []);

  // Load tenant config
  useEffect(() => {
    if (!user?.tenant_id) return;
    
    async function loadConfig() {
      setLoadingConfig(true);
      try {
        const { data, error } = await supabase
          .from('tenants')
          .select('ai_config')
          .eq('id', user.tenant_id)
          .single();
        
        if (!error && data?.ai_config) {
          setCompanyInfo(data.ai_config.company_info || '');
          setPersonalInfo(data.ai_config.personal_info || '');
          setStrategicFocus(data.ai_config.strategic_focus || '');
          setTone(data.ai_config.tone || 'professional');
          setLanguage(data.ai_config.language || 'pt-PT');
        }
      } catch (e) {
        console.error('Error loading config:', e);
      } finally {
        setLoadingConfig(false);
      }
    }
    
    loadConfig();
  }, [user]);

  // Load contacts
  useEffect(() => {
    if (!user?.tenant_id || !isContactModalOpen) return;
    
    async function loadContacts() {
      setLoadingContacts(true);
      try {
        const { data, error } = await supabase
          .from('contacts')
          .select('id, name, data, private_notes')
          .order('name');
        
        if (!error && data) {
          setContacts(data.map(c => ({
            id: c.id,
            name: c.name || 'Unnamed',
            company: c.data?.company || 'Unknown',
            notes: c.private_notes || ''
          })));
        }
      } catch (e) {
        console.error('Error loading contacts:', e);
      } finally {
        setLoadingContacts(false);
      }
    }
    
    loadContacts();
  }, [user, isContactModalOpen]);

  // Save tenant config
  const handleSaveConfig = async () => {
    if (!user?.tenant_id) return;
    
    setSavingConfig(true);
    try {
      const { error } = await supabase
        .from('tenants')
        .update({
          ai_config: {
            company_info: companyInfo,
            personal_info: personalInfo,
            strategic_focus: strategicFocus,
            tone,
            language
          }
        })
        .eq('id', user.tenant_id);
      
      if (!error) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (e) {
      console.error('Error saving config:', e);
    } finally {
      setSavingConfig(false);
    }
  };

  // Save contact notes (debounced in UI logic, directly called here for simplicity)
  const handleSaveContactNotes = async (notes: string) => {
    if (!selectedContact) return;
    
    try {
      const { error } = await supabase
        .from('contacts')
        .update({ private_notes: notes })
        .eq('id', selectedContact.id);
      
      if (!error) {
        setContacts(prev => prev.map(c => 
          c.id === selectedContact.id ? { ...c, notes } : c
        ));
        setSelectedContact({ ...selectedContact, notes });
      }
    } catch (e) {
      console.error('Error saving notes:', e);
    }
  };

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Contact Modal
  if (isContactModalOpen) {
    return (
      <div className="absolute inset-0 z-50 flex flex-col bg-[#121214] animate-fade-in font-sans">
         {/* Header matching other premium headers */}
         <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
            <div className="flex items-center gap-4">
               <button onClick={() => setContactModalOpen(false)} className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                  <div className="p-2 rounded-lg border border-zinc-800 bg-zinc-900 group-hover:bg-zinc-800 transition-all">
                    <ArrowLeft size={16} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest">Back</span>
               </button>
               <div className="h-6 w-px bg-zinc-800 mx-2" />
               <h1 className="text-xl font-bold text-white tracking-tight">Entity Context Manager</h1>
            </div>
         </header>
         
         <div className="flex-1 flex overflow-hidden">
            {/* Sidebar List */}
            <div className="w-[350px] border-r border-zinc-900 bg-[#121214] flex flex-col">
               <div className="p-4 border-b border-zinc-900/50">
                  <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
                     <input 
                       type="text" 
                       value={searchTerm}
                       onChange={(e) => setSearchTerm(e.target.value)}
                       placeholder="Search entities..." 
                       className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-2.5 pl-9 pr-4 text-xs text-zinc-300 focus:outline-none focus:border-zinc-700 transition-all placeholder:text-zinc-700"
                     />
                  </div>
               </div>
               <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
                  {loadingContacts ? (
                     <div className="space-y-2 p-2">
                        {[1,2,3].map(i => (
                           <div key={i} className="h-14 bg-zinc-900/50 rounded-lg animate-pulse" />
                        ))}
                     </div>
                  ) : (
                     filteredContacts.map(contact => (
                        <button 
                          key={contact.id}
                          onClick={() => setSelectedContact(contact)}
                          className={`w-full text-left p-3 rounded-xl border transition-all group flex items-center gap-3 ${
                            selectedContact?.id === contact.id 
                              ? 'bg-zinc-900 border-zinc-800 shadow-lg' 
                              : 'bg-transparent border-transparent hover:bg-zinc-900/30'
                          }`}
                        >
                           <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-[10px] font-black border transition-all ${
                             selectedContact?.id === contact.id 
                               ? 'bg-white text-black border-white' 
                               : 'bg-zinc-950 text-zinc-600 border-zinc-800 group-hover:border-zinc-700'
                           }`}>
                              {contact.name.substring(0,2).toUpperCase()}
                           </div>
                           <div className="min-w-0">
                              <div className="flex justify-between items-center mb-0.5">
                                 <span className={`text-xs font-bold truncate ${selectedContact?.id === contact.id ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>{contact.name}</span>
                              </div>
                              <p className="text-[10px] text-zinc-600 truncate">{contact.company}</p>
                           </div>
                        </button>
                     ))
                  )}
               </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 bg-[#121214] relative">
               {selectedContact ? (
                  <div className="absolute inset-0 overflow-y-auto custom-scrollbar p-12">
                     <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
                        
                        <div className="flex items-start justify-between">
                           <div className="flex items-center gap-6">
                              <div className="w-20 h-20 bg-zinc-900 rounded-2xl flex items-center justify-center text-2xl font-black text-zinc-500 border border-zinc-800 shadow-2xl">
                                 {selectedContact.name.substring(0,2).toUpperCase()}
                              </div>
                              <div>
                                 <h2 className="text-3xl font-bold text-white tracking-tight mb-1">{selectedContact.name}</h2>
                                 <div className="flex items-center gap-2">
                                    <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{selectedContact.company}</span>
                                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active Context</span>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="h-px w-full bg-zinc-900" />

                        <div className="space-y-4">
                           <label className="flex items-center gap-2 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                              <FileText size={14} /> AI Context Memory (Private)
                           </label>
                           
                           <div className="relative group">
                              <textarea 
                                 value={selectedContact.notes}
                                 onChange={(e) => {
                                    setSelectedContact({ ...selectedContact, notes: e.target.value });
                                 }}
                                 onBlur={(e) => handleSaveContactNotes(e.target.value)}
                                 className="w-full h-96 bg-zinc-950/50 border border-zinc-800 rounded-2xl p-8 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700 resize-none leading-relaxed font-medium transition-all shadow-inner placeholder:text-zinc-800"
                                 placeholder="Enter specific behavioral notes, preferences, or history that the AI should always consider when referencing this entity..."
                              />
                              <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest bg-zinc-900 px-2 py-1 rounded border border-zinc-800">Auto-Save Active</span>
                              </div>
                           </div>
                           
                           <div className="flex gap-4 items-start p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl">
                              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 mt-0.5">
                                 <Users size={16} />
                              </div>
                              <div>
                                 <h4 className="text-xs font-bold text-blue-200 mb-1">Context Injection</h4>
                                 <p className="text-[11px] text-blue-300/70 leading-relaxed">
                                    Notes added here are injected into the system prompt whenever you interact with this entity in the Chat or generate drafts. Keep it concise.
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               ) : (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-700 select-none">
                     <div className="w-24 h-24 bg-zinc-900/50 rounded-3xl border border-zinc-800/50 flex items-center justify-center mb-6">
                        <Users size={40} className="opacity-50" />
                     </div>
                     <p className="text-xs font-black uppercase tracking-[0.4em]">Select an entity to configure</p>
                  </div>
               )}
            </div>
         </div>
      </div>
    );
  }

  // Main Config UI
  return (
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in relative">
      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] bg-zinc-800 border border-zinc-700 px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in-up">
           <CheckCircle2 size={18} className="text-emerald-500" />
           <span className="text-sm font-bold text-emerald-500">Configuração guardada com sucesso.</span>
        </div>
      )}

      <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight">AI Configuration</h1>
      </header>

      <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-10">
           
           {/* Actions Toolbar */}
           <div className="flex justify-end mb-4">
              <button 
                onClick={handleSaveConfig}
                disabled={savingConfig || loadingConfig}
                className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
              >
                <Save size={14} strokeWidth={2.5} /> {savingConfig ? 'Saving...' : 'Save Configuration'}
              </button>
           </div>

           {loadingConfig ? (
              <div className="space-y-6">
                 {[1,2,3,4].map(i => (
                    <div key={i} className="h-32 bg-zinc-900/50 rounded-xl animate-pulse" />
                 ))}
              </div>
           ) : (
              <>
                 {/* Strategic Context */}
                 <div className="space-y-6">
                    <h2 className="text-sm font-bold text-zinc-400 border-b border-zinc-800 pb-2 mb-4">Strategic Context Injection</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="flex items-center gap-2 text-xs font-bold text-zinc-500">
                             <Building2 size={14} /> Company Information
                          </label>
                          <textarea 
                            value={companyInfo}
                            onChange={(e) => setCompanyInfo(e.target.value)}
                            className="w-full h-32 bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 focus:outline-none focus:border-zinc-600 resize-none transition-colors"
                            placeholder="Describe your organization, industry, products..."
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="flex items-center gap-2 text-xs font-bold text-zinc-500">
                             <User size={14} /> Personal Information
                          </label>
                          <textarea 
                            value={personalInfo}
                            onChange={(e) => setPersonalInfo(e.target.value)}
                            className="w-full h-32 bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 focus:outline-none focus:border-zinc-600 resize-none transition-colors"
                            placeholder="Your role, preferences, priorities..."
                          />
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="flex items-center gap-2 text-xs font-bold text-zinc-500">
                          <Target size={14} /> Current Strategic Focus
                       </label>
                       <input 
                         type="text"
                         value={strategicFocus}
                         onChange={(e) => setStrategicFocus(e.target.value)}
                         className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 focus:outline-none focus:border-zinc-600 transition-colors"
                         placeholder="e.g., Q1 2025 DACH expansion, new product launch..."
                       />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500">Communication Tone</label>
                          <select 
                            value={tone}
                            onChange={(e) => setTone(e.target.value)}
                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 focus:outline-none focus:border-zinc-600 transition-colors"
                          >
                             <option value="professional">Professional</option>
                             <option value="casual">Casual & Friendly</option>
                             <option value="technical">Technical</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500">Primary Language</label>
                          <select 
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 focus:outline-none focus:border-zinc-600 transition-colors"
                          >
                             <option value="pt-PT">Português (PT)</option>
                             <option value="en-US">English (US)</option>
                             <option value="es-ES">Español</option>
                          </select>
                       </div>
                    </div>
                 </div>

                 {/* Entity Context */}
                 <div className="space-y-6">
                    <h2 className="text-sm font-bold text-zinc-400 border-b border-zinc-800 pb-2 mb-4">Entity Context</h2>
                    
                    <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 flex items-center justify-between">
                       <div className="flex items-center gap-5">
                          <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-zinc-400">
                             <Users size={24} />
                          </div>
                          <div>
                             <h3 className="text-base font-bold text-white">Contact Profiles</h3>
                             <p className="text-xs text-zinc-500 mt-1">Manage AI context notes for key relationships.</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => setContactModalOpen(true)}
                         className="px-6 py-3 bg-zinc-950 border border-zinc-800 text-zinc-300 rounded-lg text-xs font-bold hover:text-white hover:border-zinc-600 transition-all shadow-sm active:scale-95"
                       >
                          Manage Profiles
                       </button>
                    </div>
                 </div>
              </>
           )}
        </div>
      </div>
    </div>
  );
};

export default ModelConfig;
