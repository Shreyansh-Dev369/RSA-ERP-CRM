import React, { useState, FormEvent } from 'react';
import { KeyRound, Mail, Lock, User, ArrowRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { sound } from '../../lib/sound';

interface AuthFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AuthFlowModal({ isOpen, onClose, onSuccess }: AuthFlowModalProps) {
  const [step, setStep] = useState<'login' | 'signup' | 'otp' | 'forgot'>('login');
  const [email, setEmail] = useState('director@rsaos.app');
  const [password, setPassword] = useState('••••••••••••');
  const [otpDigits, setOtpDigits] = useState(['4', '8', '2', '0', '9', '1']);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sound.play('click');

    if (step === 'login' || step === 'signup') {
      setStep('otp');
    } else if (step === 'otp') {
      sound.play('chime');
      onSuccess();
    } else if (step === 'forgot') {
      setStep('login');
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-md p-8 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-2xl text-slate-950 dark:text-white relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-950 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <BrandMark size={36} subtitle="COMMAND ACCESS" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-body text-xs">
          {step === 'login' && (
            <>
              <div className="text-center mb-2">
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Crew Access Sign In</h3>
                <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-bold">Enter academy credentials to access flight deck</p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white outline-none focus:border-amber-500 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white outline-none focus:border-amber-500 text-xs font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold text-xs mt-2 flex items-center justify-center gap-2"
              >
                <span>Authorize Credentials</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-between mt-2 font-mono text-[11px] font-bold">
                <button type="button" onClick={() => setStep('forgot')} className="text-amber-700 dark:text-gold-400 hover:underline">
                  Forgot Password?
                </button>
                <button type="button" onClick={() => setStep('signup')} className="text-slate-600 dark:text-slate-400 hover:underline">
                  Register New Account
                </button>
              </div>
            </>
          )}

          {step === 'otp' && (
            <>
              <div className="text-center mb-2">
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">2FA Verification Token</h3>
                <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-bold">Enter 6-digit security code sent to {email}</p>
              </div>

              <div className="flex justify-center gap-2 my-4">
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const newDigits = [...otpDigits];
                      newDigits[index] = e.target.value;
                      setOtpDigits(newDigits);
                    }}
                    className="w-11 h-12 text-center font-mono text-lg font-bold rounded-xl border-2 border-amber-500/50 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white outline-none focus:border-amber-500"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Verify Token & Enter OS</span>
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
