import React, { useState } from 'react';
import { Compass, QrCode, ShieldCheck, Award, Share2, Download, CheckCircle2, RotateCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { RsaLogoMark, RsaWatermark } from '../ui/RsaLogo';
import { TiltCard, SuccessBurst } from '../../lib/motion';
import { sound } from '../../lib/sound';

export const DigitalIdCard = ({
  student = {
    name: "Cadet Ethan Hunt",
    id: "RSA-CPL-2026-089",
    course: "Commercial Pilot License (CPL + Multi-Engine)",
    batch: "Batch 2026-Alpha",
    flightHours: "148.5 hrs",
    validUntil: "12/2028",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
  }
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const handleFlip = () => {
    sound.playClick();
    setIsFlipped(!isFlipped);
  };

  const handleDownloadPass = () => {
    sound.playChime();
    setShowBurst(true);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6 p-4">
      <SuccessBurst active={showBurst} color="#D4A017" onComplete={() => setShowBurst(false)} />

      <div className="text-center max-w-md">
        <Badge module="student" size="md" className="mb-2">VERIFIED CADET ID DECK</Badge>
        <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Official Digital Pilot Credentials</h2>
        <p className="text-xs text-ink-500 font-sans mt-1">
          Interactive holographic pass with 3D tilt glare and flip back-face logbook verification.
        </p>
      </div>

      {/* 3D Flip Card Container (§7.6) */}
      <TiltCard maxTilt={8} className="w-full max-w-md h-[460px]">
        <div
          onClick={handleFlip}
          className="relative w-full h-full rounded-3xl p-6 bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 text-white shadow-2xl border border-amber-500/40 overflow-hidden flex flex-col justify-between transition-transform duration-700 preserve-3d cursor-pointer group"
          style={{
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
          }}
        >
          {/* Holographic Metallic Foil Sheen Sweep */}
          <div className="absolute -inset-full bg-gradient-to-r from-transparent via-teal-400/20 via-white/30 to-transparent transform rotate-45 group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

          {/* RSA Logo Watermark Crest (§1) */}
          <RsaWatermark className="-bottom-8 -right-8" />

          {/* Ambient Gold & Teal Corner Glow */}
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />

          {/* FRONT FACE CONTENT */}
          <div className={`w-full h-full flex flex-col justify-between ${isFlipped ? 'hidden' : 'block'}`}>
            
            {/* Header: RSA Logo Mark + Badge */}
            <div className="flex items-center justify-between relative z-10">
              <RsaLogoMark height={32} />
              <Badge module="accounts" size="sm" variant="solid">CPL ENDORSED</Badge>
            </div>

            {/* Middle: Cadet Photo & Info */}
            <div className="flex items-center gap-5 my-4 relative z-10">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-2xl bg-ink-800">
                  <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-teal-500 border-2 border-ink-950 flex items-center justify-center text-white">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="flex-1 space-y-1">
                <h4 className="text-lg font-bold font-display text-white leading-tight">{student.name}</h4>
                <div className="text-xs font-mono text-amber-300 font-semibold">{student.id}</div>
                <p className="text-[11px] text-ink-300 font-sans leading-snug line-clamp-2">{student.course}</p>
                <div className="text-[10px] font-mono text-ink-400 uppercase pt-1">{student.batch}</div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-2xl bg-white/5 border border-white/10 relative z-10 font-mono backdrop-blur-md">
              <div>
                <span className="text-[9px] text-ink-400 block uppercase">Logbook</span>
                <span className="text-sm font-bold text-amber-300">{student.flightHours}</span>
              </div>
              <div>
                <span className="text-[9px] text-ink-400 block uppercase">Status</span>
                <span className="text-xs font-bold text-teal-400 flex items-center gap-0.5 mt-0.5">
                  <CheckCircle2 className="w-3 h-3" /> ACTIVE
                </span>
              </div>
              <div>
                <span className="text-[9px] text-ink-400 block uppercase">Valid Thru</span>
                <span className="text-xs font-bold text-white">{student.validUntil}</span>
              </div>
            </div>

            {/* Bottom Bar: QR Code & Flip Hint */}
            <div className="flex items-center justify-between pt-3 border-t border-white/10 relative z-10">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white rounded-lg text-ink-950">
                  <QrCode className="w-8 h-8" />
                </div>
                <div className="text-[10px] font-mono text-ink-300">
                  <div>AUTH HASH: 8F9A-CPL</div>
                  <div className="text-teal-400">AIRSIDE CLEARED</div>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs font-mono text-amber-400 hover:text-amber-300">
                <RotateCw className="w-4 h-4" /> Flip Pass
              </div>
            </div>
          </div>

          {/* BACK FACE CONTENT (180deg Rotated) */}
          <div
            className={`w-full h-full flex flex-col justify-between ${isFlipped ? 'block' : 'hidden'}`}
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="text-xs font-mono text-amber-400 font-bold uppercase">FLIGHT LOGBOOK ENDORSEMENT</span>
              <Badge module="accounts" size="sm">DGCA VERIFIED</Badge>
            </div>

            <div className="space-y-3 font-mono text-xs text-ink-300 my-auto">
              <div className="flex justify-between"><span>Dual Instrument Hours:</span><span className="text-white font-bold">45.0 hrs</span></div>
              <div className="flex justify-between"><span>Solo Cross-Country:</span><span className="text-white font-bold">62.5 hrs</span></div>
              <div className="flex justify-between"><span>Multi-Engine ALSIM Sim:</span><span className="text-teal-400 font-bold">41.0 hrs</span></div>
              <div className="flex justify-between"><span>Night Rating Clearance:</span><span className="text-amber-300 font-bold">PASSED</span></div>
              <div className="pt-2 border-t border-white/10 text-[10px] text-ink-400">
                ISSUED BY: Chief Flight Instructor Capt. Ryan Sharma (#CFI-8821)
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs font-mono text-amber-400">
              <span>Click card to return front</span>
              <RotateCw className="w-4 h-4" />
            </div>
          </div>

        </div>
      </TiltCard>

      {/* Action Triggers */}
      <div className="flex items-center gap-3">
        <Button variant="secondary" size="sm" icon={Share2} onClick={handleFlip}>
          {isFlipped ? 'Show Front' : 'Flip to Logbook'}
        </Button>
        <Button variant="gold" size="sm" icon={Download} onClick={handleDownloadPass}>
          Download High-Res Pass
        </Button>
      </div>
    </div>
  );
};
