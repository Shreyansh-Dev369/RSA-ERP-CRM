import React, { useState, FormEvent } from 'react';
import { Send, CheckCircle2, KeyRound } from 'lucide-react';
import { MorphButton } from '../../components/motion/MorphButton';
import { sound } from '../../lib/sound';

interface ForgotPasswordProps {
  onBackToLogin: () => void;
}

export function ForgotPassword({ onBackToLogin }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    sound.play('click');

    setTimeout(() => {
      setStatus('success');
      setSent(true);
      sound.play('chime');
    }, 1200);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl border border-gold-400/30 bg-navy-900/85 backdrop-blur-2xl shadow-2xl text-white">
      <div className="flex flex-col items-center text-center gap-2 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gold-400/10 border border-gold-400/40 flex items-center justify-center text-gold-400">
          <KeyRound className="w-6 h-6" />
        </div>
        <h2 className="font-display text-2xl font-bold">Reset Flight Credentials</h2>
        <p className="font-body text-xs text-slate-400">
          Enter your registered work email to receive password restoration instructions
        </p>
      </div>

      {!sent ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-body text-xs">
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-slate-300">Registered Work Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="captain@rsaos.app"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
            />
          </div>

          <MorphButton
            state={status}
            label="Dispatch Restoration Link"
            successLabel="Instructions Dispatched ✓"
            className="w-full py-3.5 bg-gradient-to-r from-gold-400 to-amber-500 text-slate-950 font-bold text-xs"
          />
        </form>
      ) : (
        <div className="flex flex-col items-center text-center gap-4 py-4">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <Send className="w-10 h-10 text-gold-400 animate-bounce" />
          </div>

          <div className="flex flex-col gap-1 font-body text-xs">
            <h3 className="font-display font-bold text-lg text-emerald-400 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" /> Check Your Inbox
            </h3>
            <p className="text-slate-300 max-w-xs">
              We dispatched a secure recovery link to <span className="font-mono text-gold-300">{email}</span>.
            </p>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-white/10 text-center font-body text-xs text-slate-400">
        Remembered password?{' '}
        <button onClick={onBackToLogin} className="text-gold-400 font-semibold hover:underline">
          Return to Sign In
        </button>
      </div>
    </div>
  );
}
