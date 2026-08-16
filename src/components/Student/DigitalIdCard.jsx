import React from 'react';
import { Compass, QrCode, ShieldCheck, Award, Share2, Download, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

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
  return (
    <div className="w-full flex flex-col items-center gap-6 p-4">
      <div className="text-center max-w-md">
        <Badge module="student" size="md" className="mb-2">VERIFIED CADET ID DECK</Badge>
        <h2 className="text-2xl font-bold font-display text-ink-900">Official Digital Pilot Credentials</h2>
        <p className="text-xs text-ink-500 font-sans mt-1">
          Official aviation academy identity card for flight line clearance, simulator access, and airfield check-in.
        </p>
      </div>

      {/* The Flex Screen Card (Holographic Glass Shine) */}
      <div className="relative w-full max-w-md h-[460px] rounded-3xl p-6 bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 text-white shadow-2xl border border-amber-500/30 overflow-hidden flex flex-col justify-between group">
        
        {/* Animated Holographic Metallic Sheen Effect */}
        <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform rotate-45 group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

        {/* Ambient Gold & Orange Corner Glow */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-start justify-between relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shadow-md">
              <Compass className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold font-display tracking-wide text-white">RIGHT SOURCE AVIATION</h3>
              <p className="text-[9px] font-mono text-amber-400 tracking-widest uppercase">PILOT ACADEMY ID</p>
            </div>
          </div>
          <Badge module="accounts" size="sm" variant="solid">CPL ENDORSED</Badge>
        </div>

        {/* Middle Body: Avatar & Details */}
        <div className="flex items-center gap-5 my-4 relative z-10">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-xl bg-ink-800">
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
        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-2xl bg-white/5 border border-white/10 relative z-10 font-mono">
          <div>
            <span className="text-[9px] text-ink-400 block uppercase">Logbook Hours</span>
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

        {/* Bottom Bar: QR Code Readout */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10 relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white rounded-lg text-ink-950">
              <QrCode className="w-8 h-8" />
            </div>
            <div className="text-[10px] font-mono text-ink-300">
              <div>AUTH HASH: 8F9A-CPL</div>
              <div className="text-teal-400">STATUS: AIRSIDE CLEARED</div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Award className="w-6 h-6 text-amber-400 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <Button variant="secondary" size="sm" icon={Share2}>
          Share Pass
        </Button>
        <Button variant="gold" size="sm" icon={Download}>
          Download High-Res PDF
        </Button>
      </div>
    </div>
  );
};
