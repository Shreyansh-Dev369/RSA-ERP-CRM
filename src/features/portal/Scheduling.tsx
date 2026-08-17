import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle, Plus, X } from 'lucide-react';
import { sound } from '../../lib/sound';

export function Scheduling() {
  const [conflictAlert, setConflictAlert] = useState(false);

  const times = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];
  const bays = [
    { name: 'A320 SIM BAY 01', track: 'CPL · Multi-Engine Block', accent: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-gold-300' },
    { name: 'B737 SIM BAY 02', track: 'IR · Emergency Procedures', accent: 'border-violet-500/40 bg-violet-500/10 text-violet-800 dark:text-violet-300' },
    { name: 'GROUND ROOM 3A', track: 'PPL · Air Law & Meteorology', accent: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">SCHEDULING / WEEK 34</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">Simulator & Flight Slot Matrix</h1>
        </div>

        <button
          onClick={() => {
            sound.play('tick');
            setConflictAlert(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(240,180,41,0.3)] flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Reserve Slot
        </button>
      </div>

      <div className="p-6 rounded-2xl border border-amber-900/15 dark:border-white/10 bg-white/80 dark:bg-navy-900/60 backdrop-blur-xl overflow-x-auto select-none shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-amber-900/15 dark:border-white/10 mb-6 font-mono text-xs">
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg border border-amber-900/15 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-slate-900 dark:text-white text-sm">18 — 22 AUGUST 2026</span>
            <button className="p-2 rounded-lg border border-amber-900/15 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <span className="px-3 py-1 rounded-lg border border-amber-900/15 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-amber-700 dark:text-gold-400 font-bold">
            WEEK VIEW
          </span>
        </div>

        <div className="min-w-[700px] grid grid-cols-6 gap-3">
          <div className="font-mono text-xs text-slate-500 font-bold pb-2">BAY / TIME</div>
          {['MON 18', 'TUE 19', 'WED 20', 'THU 21', 'FRI 22'].map((d) => (
            <div key={d} className="font-mono text-xs text-center text-slate-600 dark:text-slate-400 font-bold pb-2">
              {d}
            </div>
          ))}

          {bays.map((bay, row) => (
            <React.Fragment key={bay.name}>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-amber-900/15 dark:border-white/10 flex flex-col justify-center">
                <span className="font-display font-bold text-xs text-slate-900 dark:text-white">{bay.name}</span>
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">{bay.track}</span>
              </div>

              {[0, 1, 2, 3, 4].map((col) => {
                const isBooked = (row + col) % 3 === 1;
                return (
                  <div
                    key={col}
                    className="h-20 rounded-xl border border-dashed border-amber-900/20 dark:border-white/10 bg-slate-50/50 dark:bg-navy-950/40 p-2 flex flex-col justify-between hover:border-amber-500 dark:hover:border-gold-400 hover:shadow-[0_0_20px_rgba(240,180,41,0.25)] transition-all cursor-pointer"
                  >
                    {isBooked ? (
                      <div className={`h-full rounded-lg border p-2 flex flex-col justify-between font-bold ${bay.accent}`}>
                        <span className="font-mono font-bold text-[10px] uppercase">
                          {row === 0 ? 'A320 SIM' : row === 1 ? 'IR BRIEF' : 'AIR LAW'}
                        </span>
                        <span className="font-mono text-[10px]">
                          {times[col]} · {row === 0 ? 'A. Mehta' : 'Z. Khan'}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono text-[10px] text-slate-400 dark:text-slate-600 text-center my-auto font-bold">Available</span>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      {conflictAlert && (
        <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 select-none">
          <div className="w-full max-w-md p-6 rounded-3xl border border-rose-500/40 bg-white dark:bg-navy-900 shadow-2xl text-slate-900 dark:text-white">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-4">
              <h3 className="font-display text-lg font-bold flex items-center gap-2 text-rose-600 dark:text-rose-400">
                <AlertTriangle className="w-5 h-5 animate-bounce" /> Bay Overlap Detected
              </h3>
              <button onClick={() => setConflictAlert(false)} className="text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3 font-body text-xs">
              <p className="text-slate-700 dark:text-slate-300">
                A320 Sim Bay 01 is already allocated to <strong className="text-slate-900 dark:text-white">Cadet Aarav Mehta</strong> at 14:00.
              </p>
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-800 dark:text-rose-300 font-mono text-[11px] font-bold">
                AUTOMATIC RESOLUTION: Shift request to B737 Sim Bay 02 or reschedule to 16:00.
              </div>

              <button
                onClick={() => {
                  sound.play('chime');
                  setConflictAlert(false);
                }}
                className="w-full py-3.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold text-xs mt-2"
              >
                Auto-Resolve & Reserve B737 Sim Bay 02
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
