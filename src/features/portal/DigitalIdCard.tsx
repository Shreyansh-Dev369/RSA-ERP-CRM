import React, { useState } from 'react';
import { QrCode, RefreshCw } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { sound } from '../../lib/sound';

export function DigitalIdCard() {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    sound.play('whoosh');
    setFlipped(!flipped);
  };

  return (
    <div className="flex flex-col items-center gap-8 select-none">
      <div className="text-center">
        <span className="font-mono text-xs text-gold-400 tracking-widest uppercase">DIGITAL CREDENTIAL VAULT</span>
        <h1 className="font-display text-3xl font-bold text-white mt-1">Cadet Digital Flight Pass</h1>
        <p className="font-body text-xs text-slate-400 mt-1">Click card to flip between front and DGCA security QR reverse.</p>
      </div>

      <div
        onClick={handleFlip}
        data-cursor="hover-link"
        className="w-full max-w-sm h-64 perspective-1000 cursor-pointer"
      >
        <div
          className={`relative w-full h-full rounded-3xl border border-gold-400/40 bg-gradient-to-tr from-navy-950 via-navy-900 to-amber-950/40 p-6 shadow-2xl transition-transform duration-700 transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-gold-400/10 to-transparent pointer-events-none opacity-50 animate-pulse" />

          {!flipped ? (
            <div className="flex flex-col justify-between h-full text-white">
              <div className="flex items-center justify-between">
                <BrandMark size={32} subtitle="OFFICIAL CADET CREDENTIAL" />
                <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  ACTIVE
                </span>
              </div>

              <div className="flex items-center gap-4 my-auto">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-amber-500 flex items-center justify-center font-mono font-bold text-xl text-slate-950 shadow-md">
                  AM
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Cadet Aarav Mehta</h3>
                  <p className="font-mono text-xs text-gold-300">ID: CAD-1001 · CPL Track</p>
                  <p className="font-mono text-[10px] text-slate-400">Class 1 DGCA Medical (Mumbai Wing)</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-slate-400">
                <span>ISSUED: 15 SEP 2025</span>
                <span className="text-gold-400">VALID UNTIL: 2028</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-white rotate-y-180">
              <div className="p-3 bg-white rounded-2xl mb-2">
                <QrCode className="w-20 h-20 text-slate-950" />
              </div>
              <span className="font-mono text-xs text-gold-300 font-bold">SCAN FOR DGCA AUDIT VERIFICATION</span>
              <span className="font-mono text-[10px] text-slate-400 mt-1">VERIFICATION: RSA OS ENCRYPTED</span>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={handleFlip}
        className="px-4 py-2 rounded-xl border border-white/10 bg-navy-900 text-xs font-mono text-slate-300 flex items-center gap-2 hover:text-white"
      >
        <RefreshCw className="w-3.5 h-3.5 text-gold-400" /> Flip Card Perspective
      </button>
    </div>
  );
}
