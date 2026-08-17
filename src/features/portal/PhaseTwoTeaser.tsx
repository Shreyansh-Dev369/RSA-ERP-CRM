import React from 'react';
import { Lock, Sparkles, Rocket } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';

interface PhaseTwoTeaserProps {
  moduleName: string;
  roadmapItems: string[];
}

export function PhaseTwoTeaser({ moduleName, roadmapItems }: PhaseTwoTeaserProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] text-center max-w-2xl mx-auto py-12 select-none">
      <TiltCard accentColor="gold" className="p-10 w-full flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/20 text-amber-800 dark:text-gold-400 border-2 border-amber-500/40 flex items-center justify-center mb-6 shadow-md">
          <Lock className="w-8 h-8" />
        </div>

        <span className="font-mono text-xs text-amber-800 dark:text-gold-400 font-bold tracking-widest uppercase">RSA OS · PHASE 2 ROADMAP</span>
        <h2 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-2">{moduleName}</h2>
        <p className="font-body text-xs text-slate-700 dark:text-slate-300 max-w-md mt-3 font-medium leading-relaxed">
          This enterprise module is scheduled for full deployment in RSA OS Phase 2. The baseline MVP core remains active for ground school, simulator slotting, and cadet ledgers.
        </p>

        <div className="mt-8 pt-6 border-t border-amber-900/15 dark:border-white/10 w-full text-left font-body text-xs">
          <span className="font-mono text-[11px] text-slate-500 font-bold uppercase tracking-widest block mb-3 text-center">
            SCHEDULED PHASE 2 CAPABILITIES
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {roadmapItems.map((item, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-100 dark:bg-navy-950 border border-amber-900/10 dark:border-white/10 flex items-center gap-2 font-bold text-slate-950 dark:text-white">
                <Sparkles className="w-4 h-4 text-amber-700 dark:text-gold-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </TiltCard>
    </div>
  );
}
