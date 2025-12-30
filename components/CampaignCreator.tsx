
import React, { useState } from 'react';
import { generateCampaignStrategy } from '../services/geminiService';
import { Rocket, Target, Target as TargetIcon, Layers, DollarSign, ListChecks, Sparkles, Loader2 } from 'lucide-react';
import { User } from '../types';

interface CampaignCreatorProps {
  user: User;
}

const CampaignCreator: React.FC<CampaignCreatorProps> = ({ user }) => {
  const [formData, setFormData] = useState({
    product: '',
    audience: '',
    goals: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.product || !formData.audience) return;

    setLoading(true);
    setResult(null);
    try {
      const response = await generateCampaignStrategy(
        formData.product,
        formData.audience,
        formData.goals,
        {
          tenant_id: user.tenant_id,
          actor_id: user.id
        }
      );
      setResult(JSON.parse(response));
    } catch (error) {
      console.error("Campaign gen error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <header className="p-6 lg:p-10 pb-6 shrink-0">
        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 flex items-center gap-2">
          <Rocket className="text-nexus-accent" /> Campaign Forge
        </h1>
        <p className="text-slate-400">Generate data-driven marketing strategies instantly.</p>
      </header>

      {/* Floating Workspace Container */}
      <div className="flex-1 mx-6 lg:mx-10 mb-6 bg-nexus-800/20 backdrop-blur-xl border border-white/5 rounded-[2.5rem] flex flex-col lg:flex-row gap-0 overflow-hidden shadow-2xl">
        {/* Input Form Area */}
        <div className="w-full lg:w-[450px] shrink-0 bg-nexus-800/40 border-r border-white/5 p-6 lg:p-10 flex flex-col overflow-y-auto scrollbar-hide">
          <h2 className="text-xl font-semibold text-white mb-8 flex items-center gap-2">
            <Target className="text-indigo-400" size={24} /> Strategy Input
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 ml-1">Product / Service</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:ring-2 focus:ring-nexus-accent/50 focus:border-transparent transition-all outline-none"
                placeholder="e.g. Premium Coffee Subscription"
                value={formData.product}
                onChange={(e) => setFormData({...formData, product: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 ml-1">Target Audience</label>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:ring-2 focus:ring-nexus-accent/50 focus:border-transparent transition-all outline-none h-32 lg:h-40 resize-none"
                placeholder="e.g. Remote workers aged 25-40 who value quality..."
                value={formData.audience}
                onChange={(e) => setFormData({...formData, audience: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 ml-1">Primary Goals</label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:ring-2 focus:ring-nexus-accent/50 focus:border-transparent transition-all outline-none"
                placeholder="e.g. Brand awareness, 1000 signups..."
                value={formData.goals}
                onChange={(e) => setFormData({...formData, goals: e.target.value})}
              />
            </div>
            
            <button
              type="submit"
              disabled={loading || !formData.product}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-5 rounded-2xl shadow-xl shadow-indigo-500/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" /> Analyzing Markets...
                </>
              ) : (
                <>
                  <Sparkles size={20} /> Forge New Strategy
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Display Area */}
        <div className="flex-1 relative overflow-hidden bg-transparent">
            {!result && !loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-8 text-center animate-fade-in">
                    <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
                        <Layers size={40} className="opacity-30" />
                    </div>
                    <h3 className="text-xl font-medium text-slate-300 mb-2">Strategy Engine Idle</h3>
                    <p className="max-w-xs">Configure your campaign parameters to generate an AI-driven strategy.</p>
                </div>
            )}

            {loading && (
                 <div className="absolute inset-0 bg-nexus-900/40 backdrop-blur-md z-10 flex flex-col items-center justify-center text-indigo-300">
                    <div className="relative">
                        <div className="w-20 h-20 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
                        <Sparkles className="absolute inset-0 m-auto animate-pulse text-indigo-400" size={24} />
                    </div>
                    <p className="mt-6 text-lg font-medium tracking-wide">Processing Intelligence...</p>
                 </div>
            )}

            {result && !loading && (
                <div className="h-full overflow-y-auto p-6 lg:p-12 scrollbar-hide animate-fade-in-up">
                    <div className="max-w-4xl mx-auto space-y-12 pb-10">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-2 tracking-tight">{result.title}</h2>
                                <div className="flex items-center gap-3">
                                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-bold tracking-widest uppercase border border-emerald-500/20">Nexus Verified</span>
                                    <span className="text-slate-500 text-sm">{new Date().toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-12">
                            <section>
                                <h3 className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mb-4">The Strategy</h3>
                                <p className="text-2xl text-slate-200 leading-relaxed font-light">{result.strategy}</p>
                            </section>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 shadow-lg">
                                    <div className="flex items-center gap-3 text-indigo-300 mb-6 font-semibold text-lg">
                                        <TargetIcon size={24} /> Optimal Channels
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        {result.channels?.map((ch: string, i: number) => (
                                            <span key={i} className="text-sm bg-white/5 text-slate-300 px-4 py-2 rounded-xl border border-white/10 hover:border-indigo-500/30 transition-colors">{ch}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 shadow-lg">
                                    <div className="flex items-center gap-3 text-emerald-300 mb-6 font-semibold text-lg">
                                        <DollarSign size={24} /> Financial Projection
                                    </div>
                                    <p className="text-white font-mono text-3xl font-bold">{result.budgetEstimate}</p>
                                    <p className="text-slate-500 text-xs mt-2 uppercase tracking-wider">Estimated range</p>
                                </div>
                            </div>

                            <section>
                                 <h3 className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <ListChecks size={20}/> Tactical Roadmap
                                 </h3>
                                 <div className="grid grid-cols-1 gap-4">
                                    {result.keyTactics?.map((tactic: string, i: number) => (
                                        <div key={i} className="group flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 hover:border-nexus-accent/30 transition-all">
                                            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-nexus-accent/10 text-nexus-accent text-sm font-bold shrink-0 border border-nexus-accent/20">0{i + 1}</span>
                                            <span className="text-slate-200 text-lg group-hover:translate-x-1 transition-transform">{tactic}</span>
                                        </div>
                                    ))}
                                 </div>
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default CampaignCreator;
