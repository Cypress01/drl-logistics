import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Truck, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

interface AdminLoginPageProps {
  onSuccess: () => void;
  onBack: () => void;
}

export default function AdminLoginPage({ onSuccess, onBack }: AdminLoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setStatus('error');
      setErrorMsg(error.message);
    } else {
      onSuccess();
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-ctx-deep via-ctx-navy to-ctx-mid flex items-center justify-center p-6 overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-ctx-blue rounded-full opacity-[0.08] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-ctx-blue rounded-full opacity-[0.04] blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-ctx-blue to-ctx-bright items-center justify-center mb-5 shadow-[0_8px_32px_rgba(38,99,255,0.4)]">
            <Truck className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-extrabold text-white mb-1 tracking-tight">Admin Portal</h1>
          <p className="text-white/40 text-sm">DRL Management &amp; Logistics</p>
        </div>

        {/* Card */}
        <div className="bg-white/[0.06] border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.4)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-white/60 mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/[0.08] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all text-sm"
                  placeholder="admin@drllogistics.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white/60 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/[0.08] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:border-transparent transition-all text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {status === 'error' && (
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              id="admin-login-submit"
              type="submit"
              disabled={status === 'submitting'}
              className="w-full h-12 rounded-xl font-bold text-[15px] text-white bg-ctx-blue hover:bg-ctx-accent transition-all hover:shadow-[0_8px_24px_rgba(38,99,255,0.5)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-white/30 hover:text-white/60 transition-colors text-xs font-medium"
          >
            ← Back to site
          </button>
          <p className="text-white/25 text-xs">
            Authorised personnel only
          </p>
        </div>
      </div>
    </div>
  );
}
