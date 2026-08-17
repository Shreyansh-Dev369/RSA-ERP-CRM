import React, { ReactNode } from 'react';
import { BrandMark } from '../../components/ui/BrandMark';
import { AuroraBackground } from '../../components/motion/AuroraBackground';
import { FlightPathHero } from '../../components/motion/FlightPathHero';

interface AuthLayoutProps {
  children: ReactNode;
  backToSite: () => void;
}

export function AuthLayout({ children, backToSite }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen bg-[#0A0F1F] text-white flex items-center justify-center p-4 lg:p-8 overflow-hidden select-none">
      <AuroraBackground className="w-full h-full flex items-center justify-center">
        {/* Top Back Navigation */}
        <button
          onClick={backToSite}
          className="absolute top-6 left-6 z-50 font-mono text-xs text-slate-400 hover:text-gold-400 flex items-center gap-2 transition-colors"
        >
          ← Return to RSA OS Landing
        </button>

        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
          {/* Main Auth Form Container */}
          <div className="lg:col-span-7 flex justify-center">
            {children}
          </div>

          {/* Right Visual Panel (Desktop Only) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-between h-[540px] p-8 rounded-3xl border border-white/10 bg-navy-900/60 backdrop-blur-2xl relative overflow-hidden">
            <div className="relative z-10">
              <BrandMark size={40} subtitle="PILOT ACADEMY COMMAND OS" />
            </div>

            {/* Flight Path Visualizer */}
            <div className="relative z-10 my-auto">
              <div className="flex justify-between font-mono text-xs text-slate-400 mb-2">
                <span>MULTI-CITY WINGS: ACTIVE</span>
                <span>STATUS: OPTIMAL</span>
              </div>
              <FlightPathHero />
            </div>

            <div className="relative z-10 font-mono text-[11px] text-slate-400 flex items-center justify-between border-t border-white/10 pt-4">
              <span>RSA OS SIGNAL</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> ENCRYPTED
              </span>
            </div>
          </div>
        </div>
      </AuroraBackground>
    </div>
  );
}
