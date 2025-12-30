
import React from 'react';
import { CreditCard, Zap, Clock, CheckCircle2, Download } from 'lucide-react';

const Billing: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in">
      <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
          Billing & Usage
        </h1>
        <div className="flex flex-col items-end">
           <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
           <span className="text-sm font-mono font-bold text-white">4,250</span>
        </div>
      </header>

      <div className="p-10 max-w-6xl mx-auto w-full space-y-10 overflow-y-auto custom-scrollbar">
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-xl space-y-4">
               <div className="flex justify-between items-start">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white"><Zap size={20} /></div>
                  <span className="text-2xl font-bold text-white">420k</span>
               </div>
               <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Token Usage (Current Cycle)</p>
                  <div className="h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                     <div className="h-full bg-emerald-500 w-[42%]" />
                  </div>
               </div>
            </div>
            
            <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-xl space-y-4">
               <div className="flex justify-between items-start">
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white"><Clock size={20} /></div>
                  <span className="text-2xl font-bold text-white">14 Days</span>
               </div>
               <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Days until renewal</p>
            </div>

            <div className="bg-white text-black p-6 rounded-xl space-y-4 shadow-xl">
               <div className="flex justify-between items-start">
                  <div className="p-3 bg-zinc-200 rounded-lg text-black"><CreditCard size={20} /></div>
                  <span className="text-xl font-bold">•••• 4242</span>
               </div>
               <div className="flex justify-between items-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">Payment Method</p>
                  <button className="text-[10px] font-bold underline">Update</button>
               </div>
            </div>
         </div>

         {/* Enterprise Plan Badge - Static now */}
         <div className="flex items-center gap-3 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-lg max-w-fit">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            <span className="text-sm font-bold text-emerald-500">Enterprise Plan Active</span>
         </div>

         <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-800 flex justify-between items-center">
               <h3 className="text-sm font-bold text-white">Invoice History</h3>
               <button className="text-[10px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest">Download All</button>
            </div>
            <table className="w-full text-left">
               <tbody className="text-sm">
                  {[
                     { id: 'INV-001', date: 'Oct 01, 2023', amount: '€199.00', status: 'Paid' },
                     { id: 'INV-002', date: 'Sep 01, 2023', amount: '€199.00', status: 'Paid' },
                     { id: 'INV-003', date: 'Aug 01, 2023', amount: '€199.00', status: 'Paid' },
                  ].map(inv => (
                     <tr key={inv.id} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-900/30 transition-all">
                        <td className="px-6 py-4 font-mono text-zinc-400">{inv.id}</td>
                        <td className="px-6 py-4 text-zinc-300">{inv.date}</td>
                        <td className="px-6 py-4 font-bold text-white">{inv.amount}</td>
                        <td className="px-6 py-4">
                           <span className="flex items-center gap-2 text-emerald-500 text-xs font-bold"><CheckCircle2 size={12}/> {inv.status}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button className="text-zinc-600 hover:text-white"><Download size={16}/></button>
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

export default Billing;
