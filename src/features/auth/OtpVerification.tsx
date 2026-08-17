import React, { useState, useEffect, useRef, ClipboardEvent, KeyboardEvent } from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { MorphButton } from '../../components/motion/MorphButton';
import { sound } from '../../lib/sound';

interface OtpVerificationProps {
  email?: string;
  onVerified: () => void;
}

export function OtpVerification({ email = 'captain@rsaos.app', onVerified }: OtpVerificationProps) {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState<number>(28);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== '')) {
      triggerSubmit(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text').trim().slice(0, 6);
    if (/^\d{6}$/.test(paste)) {
      const newOtp = paste.split('');
      setOtp(newOtp);
      triggerSubmit(paste);
    }
  };

  const triggerSubmit = (code: string) => {
    setStatus('loading');
    sound.play('click');

    setTimeout(() => {
      if (code === '123456' || code.length === 6) {
        setStatus('success');
        sound.play('chime');
        setTimeout(onVerified, 600);
      } else {
        setStatus('error');
        sound.play('tick');
      }
    }, 1000);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl border border-gold-400/30 bg-navy-900/85 backdrop-blur-2xl shadow-2xl text-white flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-gold-400/10 border border-gold-400/40 flex items-center justify-center text-gold-400 mb-4 shadow-[0_0_20px_rgba(240,180,41,0.2)]">
        <ShieldCheck className="w-7 h-7" />
      </div>

      <h2 className="font-display text-2xl font-bold mb-1">Verify Security Passcode</h2>
      <p className="font-body text-xs text-slate-400 max-w-xs mb-6">
        Enter the 6-digit one-time authorization code dispatched to{' '}
        <span className="text-gold-300 font-mono font-medium">{email}</span>
      </p>

      <div className="flex gap-2 mb-6" onPaste={handlePaste}>
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputsRef.current[i] = el)}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className={`w-11 h-13 rounded-xl text-center font-mono text-xl font-bold bg-navy-950 border transition-all ${
              status === 'success'
                ? 'border-emerald-400 bg-emerald-500/10 text-emerald-300 animate-bounce'
                : status === 'error'
                ? 'border-rose-500 bg-rose-500/10 text-rose-300 animate-shake'
                : digit
                ? 'border-gold-400 text-gold-300 bg-gold-400/10 shadow-[0_0_10px_rgba(240,180,41,0.3)]'
                : 'border-white/10 text-white focus:border-gold-400 focus:outline-none'
            }`}
          />
        ))}
      </div>

      <MorphButton
        state={status}
        label="Confirm Passcode"
        successLabel="Authorization Verified ✓"
        onClick={() => triggerSubmit(otp.join(''))}
        className="w-full py-3.5 bg-gold-400 hover:bg-gold-500 text-slate-950 font-bold text-xs mb-6"
      />

      <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
        <RefreshCw className={`w-3.5 h-3.5 ${timer > 0 ? 'animate-spin opacity-50' : 'text-gold-400'}`} />
        {timer > 0 ? (
          <span>Resend code in 0:{String(timer).padStart(2, '0')}</span>
        ) : (
          <button
            onClick={() => {
              setTimer(30);
              sound.play('click');
            }}
            className="text-gold-400 font-semibold hover:underline"
          >
            Resend security code now
          </button>
        )}
      </div>
    </div>
  );
}
