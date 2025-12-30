
import React from 'react';
import { Users, UserPlus, Shield, MoreVertical, Search, Filter } from 'lucide-react';

const Team: React.FC = () => {
  const members = [
    { id: 1, name: 'Hugo Silva', role: 'Administrator', email: 'hugo@nexus.ai', status: 'Active' },
    { id: 2, name: 'Ana Costa', role: 'Sales Lead', email: 'ana@nexus.ai', status: 'Active' },
    { id: 3, name: 'Operations Bot', role: 'System', email: 'ops@nexus.ai', status: 'System' },
  ];

  return (
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in">
      <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
          Team Management
        </h1>
        <div className="flex flex-col items-end">
           <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
           <span className="text-sm font-mono font-bold text-white">4,250</span>
        </div>
      </header>

      <div className="p-10 max-w-6xl mx-auto w-full space-y-6">
        
        {/* Actions Toolbar */}
        <div className="flex items-center justify-between gap-4">
           <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
              <input 
                type="text" 
                placeholder="Search members..." 
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg py-2.5 pl-9 pr-4 text-sm text-zinc-300 focus:outline-none focus:border-zinc-600 transition-all"
              />
           </div>
           <div className="flex gap-3">
              <button className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-500 rounded-lg hover:text-white transition-colors">
                 <Filter size={16} />
              </button>
              <button className="px-5 py-2.5 bg-white text-black rounded-lg text-xs font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-lg active:scale-95">
                <UserPlus size={14} strokeWidth={2.5} /> Invite Member
              </button>
           </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden shadow-sm">
           <table className="w-full text-left">
             <thead>
               <tr className="border-b border-zinc-800 bg-zinc-900/50">
                 <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Member</th>
                 <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Role</th>
                 <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Status</th>
                 <th className="px-6 py-4 text-right"></th>
               </tr>
             </thead>
             <tbody>
               {members.map(member => (
                 <tr key={member.id} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-900/30 transition-all group">
                   <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                         <div className="w-9 h-9 rounded-lg bg-zinc-800 flex items-center justify-center text-xs font-bold text-white">
                            {member.name.substring(0,2)}
                         </div>
                         <div>
                            <p className="text-sm font-bold text-white">{member.name}</p>
                            <p className="text-xs text-zinc-500">{member.email}</p>
                         </div>
                      </div>
                   </td>
                   <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                         <Shield size={14} className="text-zinc-600" />
                         <span className="text-xs text-zinc-300 font-medium">{member.role}</span>
                      </div>
                   </td>
                   <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border ${
                        member.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                      }`}>
                        {member.status}
                      </span>
                   </td>
                   <td className="px-6 py-4 text-right">
                      <button className="text-zinc-600 hover:text-white transition-colors p-2 hover:bg-zinc-800 rounded-lg">
                         <MoreVertical size={16} />
                      </button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};

export default Team;
