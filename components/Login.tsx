import React, { useState } from 'react';
import { Loader2, Hexagon, AlertCircle, Eye, EyeOff, ShieldCheck, Settings } from 'lucide-react';
import { authService } from '../services/authService';
import { isSupabaseConfigured } from '../lib/supabase';
import { User } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { user, error: authError } = await authService.signIn(email, password);
      
      if (authError) {
        setError(authError);
      } else if (user) {
        onLoginSuccess(user);
      }
    } catch (err) {
      setError('System unavailable. Critical authentication error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-zinc-950 flex items-center justify-center p-4 selection:bg-white/10 selection:text-white relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white/[0.01] rounded-full blur-[140px]" />
      </div>

      <div className="w-full max-w-md animate-fade-in relative z-10">
        <div className="flex flex-col items-center mb-10">
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)] mb-6 group hover:scale-110 transition-transform duration-500">
            <Hexagon className="text-zinc-950 fill-zinc-950 group-hover:rotate-12 transition-transform" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-zinc-100 tracking-tight">{t('loginHeader')}</h1>
          {!isSupabaseConfigured && (
            <div className="mt-4 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full flex items-center gap-2 text-amber-400">
              <Settings size={12} className="animate-spin-slow" />
              <span className="text-[10px] font-black uppercase tracking-widest">{t('pendingConfig')}</span>
            </div>
          )}
          <p className="text-sm text-zinc-500 mt-2 font-medium">{t('loginSubheader')}</p>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
          {error && (
            <div className="mb-6 p-4 bg-rose-500/5 border border-rose-500/20 rounded-2xl flex items-start gap-3 animate-fade-in-up">
              <AlertCircle className="text-rose-400 shrink-0 mt-0.5" size={16} />
              <p className="text-xs text-rose-300 font-bold leading-relaxed">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] ml-1">{t('identity')}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@nexus.ai"
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 px-5 text-sm text-zinc-100 placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-700 transition-all shadow-inner"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">{t('secretKey')}</label>
                <button type="button" className="text-[10px] font-black text-zinc-700 hover:text-zinc-400 uppercase tracking-widest transition-colors">{t('recovering')}</button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-4 px-5 text-sm text-zinc-100 placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:border-zinc-700 transition-all shadow-inner pr-14"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-700 hover:text-zinc-400 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-zinc-100 hover:bg-white text-zinc-950 h-14 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all active:scale-[0.98] shadow-xl shadow-white/5 flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>{t('authorize')} <ShieldCheck size={16} /></>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-zinc-800/50 flex flex-col items-center">
            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Autonomous Business Intelligence</p>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-8">
           <div className="flex flex-col items-center gap-1 opacity-30 hover:opacity-100 transition-opacity duration-500">
             <span className="text-[9px] font-black uppercase text-zinc-500 tracking-tighter">{t('status')}</span>
             <span className={`text-[10px] font-bold ${isSupabaseConfigured ? 'text-emerald-500' : 'text-amber-500'}`}>
                {isSupabaseConfigured ? t('systemUp') : t('offlineMode')}
             </span>
           </div>
           <div className="flex flex-col items-center gap-1 opacity-30 hover:opacity-100 transition-opacity duration-500">
             <span className="text-[9px] font-black uppercase text-zinc-500 tracking-tighter">{t('region')}</span>
             <span className="text-[10px] font-bold text-zinc-400">EU_WEST_1</span>
           </div>
           <div className="flex flex-col items-center gap-1 opacity-30 hover:opacity-100 transition-opacity duration-500">
             <span className="text-[9px] font-black uppercase text-zinc-500 tracking-tighter">{t('lat')}</span>
             <span className="text-[10px] font-bold text-zinc-400">12ms</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;