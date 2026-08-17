import React, { useState, FormEvent } from 'react';
import { ArrowRight, User, Mail, BookOpen, Lock } from 'lucide-react';
import { MorphButton } from '../../components/motion/MorphButton';
import { sound } from '../../lib/sound';

interface SignupProps {
  onSignupComplete: (email: string) => void;
  onGoLogin: () => void;
}

export function Signup({ onSignupComplete, onGoLogin }: SignupProps) {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    course: 'CPL Flight Training',
    password: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const calcPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = calcPasswordStrength(formData.password);

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    sound.play('click');
    if (step < 3) {
      setStep(step + 1);
    } else {
      setStatus('loading');
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => {
          onSignupComplete(formData.email);
        }, 500);
      }, 1000);
    }
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl border border-gold-400/30 bg-navy-900/85 backdrop-blur-2xl shadow-2xl text-white">
      <div className="flex flex-col text-center gap-1 mb-6">
        <span className="font-mono text-xs text-gold-400 uppercase tracking-widest">
          STEP {step} OF 3
        </span>
        <h2 className="font-display text-2xl font-bold">Cadet Enrollment</h2>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step >= s ? 'bg-gold-400 shadow-[0_0_10px_#F0B429]' : 'bg-navy-800'
            }`}
          />
        ))}
      </div>

      <form onSubmit={handleNext} className="flex flex-col gap-4 font-body text-xs">
        {step === 1 && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs text-slate-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-gold-400" /> Full Name
              </label>
              <input
                required
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Cadet Aarav Mehta"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-gold-400" /> Email Address
              </label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="aarav.m@gmail.com"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
              />
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs text-slate-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-gold-400" /> Desired Flight Program
              </label>
              <select
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
              >
                <option value="CPL Flight Training">Commercial Pilot License (CPL)</option>
                <option value="PPL Ground School">Private Pilot License (PPL)</option>
                <option value="DGCA Ground Classes">DGCA Ground Classes (Nav/Met/Air Regs)</option>
                <option value="A320 Type Rating">A320 Type Rating</option>
                <option value="B737 Type Rating">B737 Type Rating</option>
                <option value="Cadet Pilot Program">Cadet Pilot Program</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs text-slate-300">Contact Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
              />
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs text-slate-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-gold-400" /> Create Security Key
              </label>
              <input
                required
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Minimum 8 characters"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-slate-400">Security Rating</span>
                <span
                  className={
                    strength >= 3
                      ? 'text-emerald-400 font-bold'
                      : strength === 2
                      ? 'text-amber-400'
                      : 'text-rose-400'
                  }
                >
                  {strength >= 3 ? 'STRONG' : strength === 2 ? 'MEDIUM' : 'WEAK'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1 h-1.5">
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className={`rounded-full transition-colors ${
                      strength >= bar
                        ? strength >= 3
                          ? 'bg-emerald-400'
                          : strength === 2
                          ? 'bg-amber-400'
                          : 'bg-rose-400'
                        : 'bg-navy-800'
                    }`}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {step < 3 ? (
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gold-400 hover:bg-gold-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 mt-2 transition-all"
          >
            <span>Continue</span> <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <MorphButton
            state={status}
            label="Verify & Complete Request"
            successLabel="OTP Dispatched ✓"
            className="w-full py-3.5 bg-gradient-to-r from-gold-400 to-amber-500 text-slate-950 font-bold text-xs mt-2"
          />
        )}
      </form>

      <div className="mt-6 pt-4 border-t border-white/10 text-center font-body text-xs text-slate-400">
        Already registered?{' '}
        <button onClick={onGoLogin} className="text-gold-400 font-semibold hover:underline">
          Sign In
        </button>
      </div>
    </div>
  );
}
