import React, { useState } from 'react';
import { Layers, Plus, Users, Calendar, AlertTriangle, ChevronRight, X } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';
import { sound } from '../../lib/sound';

export function CourseBatchManagement() {
  const [createModal, setCreateModal] = useState(false);
  const [courseName, setCourseName] = useState('A320 Type Rating');
  const [batchCode, setBatchCode] = useState('BATCH-2026-A3');

  const courseList = [
    { id: 'CRS-01', name: 'CPL Flight Training', duration: '18 Months', batches: 8, enrolled: 42, max: 45, instructor: 'Capt. Vikram Singh' },
    { id: 'CRS-02', name: 'DGCA Ground School', duration: '6 Months', batches: 5, enrolled: 38, max: 40, instructor: 'Capt. Ananya Sen' },
    { id: 'CRS-03', name: 'A320 Type Rating', duration: '3 Months', batches: 4, enrolled: 24, max: 24, instructor: 'Capt. Rajesh Kumar', warning: true },
    { id: 'CRS-04', name: 'B737 Type Rating', duration: '3 Months', batches: 3, enrolled: 18, max: 20, instructor: 'Capt. Sneha Kulkarni' },
    { id: 'CRS-05', name: 'Cadet Pilot Program', duration: '24 Months', batches: 6, enrolled: 30, max: 35, instructor: 'Capt. Tariq Ahmed' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">ACADEMICS / COURSE & BATCHES</span>
          <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Course & Batch Management</h1>
        </div>

        <button
          onClick={() => {
            sound.play('click');
            setCreateModal(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(240,180,41,0.3)] flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Create New Batch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courseList.map((crs) => {
          const fillPercentage = Math.round((crs.enrolled / crs.max) * 100);
          return (
            <TiltCard key={crs.id} accentColor={crs.warning ? 'rose' : 'gold'} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-amber-800 dark:text-gold-400">{crs.id}</span>
                  <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-amber-500/20 text-amber-900 dark:text-gold-300 border border-amber-500/30">
                    {crs.duration}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white">{crs.name}</h3>
                <p className="font-mono text-xs text-slate-700 dark:text-slate-300 mt-1 font-semibold">Lead: {crs.instructor}</p>

                <div className="mt-5 pt-4 border-t border-amber-900/15 dark:border-white/10 flex flex-col gap-2 font-mono text-xs">
                  <div className="flex justify-between text-slate-800 dark:text-slate-200 font-bold">
                    <span>Enrolled Cadets:</span>
                    <span>{crs.enrolled} / {crs.max}</span>
                  </div>

                  {/* Animated Capacity Fill-Bar */}
                  <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-navy-950 overflow-hidden border border-amber-900/10 dark:border-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        fillPercentage >= 100 ? 'bg-rose-500' : fillPercentage > 85 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>

                  {fillPercentage >= 100 && (
                    <div className="flex items-center gap-1.5 text-[11px] text-rose-700 dark:text-rose-400 font-bold mt-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Batch At Max Capacity (Waitlist Active)
                    </div>
                  )}
                </div>
              </div>

              <button className="w-full mt-6 py-2.5 rounded-xl border border-amber-900/15 dark:border-white/10 bg-slate-100 dark:bg-navy-950 hover:bg-slate-200 dark:hover:bg-navy-800 font-display text-xs text-slate-950 dark:text-white font-bold transition-colors flex items-center justify-center gap-1">
                View Batch Schedule <ChevronRight className="w-4 h-4" />
              </button>
            </TiltCard>
          );
        })}
      </div>

      {createModal && (
        <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 select-none">
          <div className="w-full max-w-md p-6 rounded-3xl border border-amber-500/40 bg-white dark:bg-navy-900 shadow-2xl text-slate-950 dark:text-white">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-4">
              <h3 className="font-display text-lg font-bold flex items-center gap-2 text-amber-700 dark:text-gold-400">
                <Layers className="w-5 h-5" /> Initialize New Training Batch
              </h3>
              <button onClick={() => setCreateModal(false)} className="text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 font-body text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Linked Program</label>
                <select
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white outline-none focus:border-amber-500 text-xs font-bold"
                >
                  <option value="A320 Type Rating">A320 Type Rating</option>
                  <option value="B737 Type Rating">B737 Type Rating</option>
                  <option value="CPL Flight Training">CPL Flight Training</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Batch Identifier Code</label>
                <input
                  type="text"
                  value={batchCode}
                  onChange={(e) => setBatchCode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white outline-none focus:border-amber-500 text-xs font-bold font-mono"
                />
              </div>

              <button
                onClick={() => {
                  sound.play('chime');
                  setCreateModal(false);
                }}
                className="w-full py-3.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold text-xs mt-2"
              >
                Deploy Batch Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
