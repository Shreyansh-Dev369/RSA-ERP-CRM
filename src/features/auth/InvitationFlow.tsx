import React, { useState, FormEvent } from 'react';
import { UserCheck, CheckCircle, Upload } from 'lucide-react';
import { MorphButton } from '../../components/motion/MorphButton';
import { sound } from '../../lib/sound';

interface InvitationFlowProps {
  token?: string;
  onAccepted: () => void;
}

export function InvitationFlow({ token = 'inv-8849-rsa', onAccepted }: InvitationFlowProps) {
  const [step, setStep] = useState<number>(1);
  const [fullName, setFullName] = useState('Capt. Vikram Singh');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleAccept = (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    sound.play('click');

    setTimeout(() => {
      setStatus('success');
      setStep(2);
      sound.play('chime');
    }, 1000);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl border border-gold-400/30 bg-navy-900/85 backdrop-blur-2xl shadow-2xl text-white">
      {step === 1 ? (
        <>
          <div className="flex flex-col items-center text-center gap-2 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-400/40 flex items-center justify-center text-violet-400">
              <UserCheck className="w-6 h-6" />
            </div>
            <span className="font-mono text-[10px] text-violet-400 uppercase tracking-widest px-2 py-0.5 rounded bg-violet-500/20">
              OFFICIAL RSA OS STAFF INVITATION
            </span>
            <h2 className="font-display text-2xl font-bold mt-1">Accept Flight Position</h2>
            <p className="font-body text-xs text-slate-400">
              You have been invited as <strong className="text-white">Senior A320 Sim Instructor</strong>
            </p>
          </div>

          <form onSubmit={handleAccept} className="flex flex-col gap-4 font-body text-xs">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-slate-300">Invitee Email</label>
              <input
                disabled
                readOnly
                value="vikram.singh@rsaos.app"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/60 text-xs text-slate-400 font-mono"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-mono text-slate-300">Instructor Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-mono text-slate-300">Create Account Security Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-navy-950/80 text-xs text-white focus:border-gold-400 outline-none"
              />
            </div>

            <MorphButton
              state={status}
              label="Accept Invitation & Activate"
              successLabel="Account Activated ✓"
              className="w-full py-3.5 bg-gradient-to-r from-violet-500 to-gold-400 text-slate-950 font-bold text-xs mt-2"
            />
          </form>
        </>
      ) : (
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl font-bold">Instructor Onboarding</h2>
          <p className="font-body text-xs text-slate-300">
            Welcome to RSA OS Pilot Academy. Complete checklist items to enter command desk.
          </p>

          <div className="w-full flex flex-col gap-2 font-body text-xs text-left my-2">
            <div className="flex items-center gap-3 p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Identity & DGCA Credentials Verified</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-navy-950">
              <span className="flex items-center gap-2">
                <Upload className="w-4 h-4 text-gold-400" /> Upload Pilot License PDF
              </span>
              <span className="font-mono text-[10px] text-amber-400">PENDING</span>
            </div>
          </div>

          <button
            onClick={onAccepted}
            className="w-full py-3.5 rounded-xl bg-gold-400 hover:bg-gold-500 text-slate-950 font-bold text-xs transition-all"
          >
            Enter Operational Portal →
          </button>
        </div>
      )}
    </div>
  );
}
