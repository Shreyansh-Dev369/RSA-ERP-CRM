import React, { useState, FormEvent } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { MorphButton } from '../../components/motion/MorphButton';
import { sound } from '../../lib/sound';

interface LoginProps {
  onLoginSuccess: (user: { email: string; role: string }) => void;
  onGoSignup: () => void;
  onGoForgot: () => void;
}

export function Login({ onLoginSuccess, onGoSignup, onGoForgot }: LoginProps) {
  const [email, setEmail] = useState('captain@rsaos.app');
  const [password, setPassword] = useState('AcademyPassword123');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('admin');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [error, setError] = useState('');

  const roles = [
    { id: 'admin', label: 'Admin' },
    { id: 'counselor', label: 'Counselor' },
    { id: 'instructor', label: 'Instructor' },
    { id: 'cadet', label: 'Cadet' },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please enter a valid pilot academy work email.');
      sound.play('tick');
      return;
    }
    if (password.length < 8) {
      setError('Security key must contain at least 8 characters.');
      sound.play('tick');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        onLoginSuccess({ email, role });
      }, 500);
    }, 1200);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl border border-gold-400/30 bg-navy-900/85 backdrop-blur-2xl shadow-2xl text-white">
      <div className="flex flex-col items-center text-center gap-2 mb-6">
        <BrandMark size={44} label={false} />
        <h2 className="font-display text-2xl font-bold text-white mt-2">Welcome Back, Captain</h2>
        <p className="font-body text-xs text-slate-400">
          Enter flight credentials to access RSA OS Pilot Command Deck
        </p>
      </div>

      {/* Role Switcher Chips */}
      <div className="flex items-center justify-between p-1 bg-navy-950/80 border border-white/10 rounded-xl mb-6">
        {roles.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRole(r.id)}
            className={`flex-1 py-1.5 font-mono text-[11px] rounded-lg transition-all ${
              role === r.id
                ? 'bg-gold-400 text-slate-950 font-bold shadow-[0_0_12px_rgba(240,180,41,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-xs text-slate-300 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-gold-400" /> Work Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="captain@rsaos.app"
            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs font-body text-white placeholder:text-slate-600 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="font-mono text-xs text-slate-300 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-gold-400" /> Security Key
            </label>
            <button
              type="button"
              onClick={onGoForgot}
              className="font-mono text-[11px] text-gold-400 hover:underline"
            >
              Forgot?
            </button>
          </div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs font-body text-white placeholder:text-slate-600 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 transition-all pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-slate-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {error && (
          <p className="font-mono text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 p-2.5 rounded-lg text-center">
            {error}
          </p>
        )}

        <MorphButton
          state={status}
          label="Authenticate & Enter →"
          successLabel="Access Granted ✓"
          className="w-full py-3.5 bg-gradient-to-r from-gold-400 to-amber-500 hover:brightness-110 text-slate-950 font-bold text-xs shadow-[0_0_20px_rgba(240,180,41,0.3)] mt-2"
        />
      </form>

      <div className="mt-6 pt-4 border-t border-white/10 text-center font-body text-xs text-slate-400">
        New cadet or staff member?{' '}
        <button onClick={onGoSignup} className="text-gold-400 font-semibold hover:underline">
          Request Enrollment
        </button>
      </div>
    </div>
  );
}
