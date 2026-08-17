import React, { useState, useEffect } from 'react';
import { UserCheck, Plus, X } from 'lucide-react';
import { fetchInstructors } from '../../lib/api/client';
import { TiltCard } from '../../components/motion/TiltCard';
import { sound } from '../../lib/sound';

export function InstructorsTable() {
  const [inviteModal, setInviteModal] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Chief Sim Instructor');

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-amber-400 font-bold tracking-widest uppercase">STAFF / FLIGHT INSTRUCTORS (15 STAFF)</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">Flight Instructor Roster</h1>
        </div>

        <button
          onClick={() => {
            sound.play('click');
            setInviteModal(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-amber-500 dark:bg-amber-400 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Invite Instructor
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {seedInstructors.slice(0, 6).map((ins) => (
          <TiltCard key={ins.id} accentColor="amber" className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-400">{ins.id}</span>
                <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-emerald-500/20 text-emerald-800 dark:text-emerald-400 border border-emerald-500/30">
                  {ins.status}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{ins.name}</h3>
              <p className="font-body text-xs text-slate-600 dark:text-slate-400 mt-1">{ins.rating}</p>

              <div className="mt-4 pt-4 border-t border-amber-900/15 dark:border-white/10 flex flex-col gap-2 font-mono text-xs">
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <span>Training Hub:</span>
                  <span className="text-sky-600 dark:text-sky-400 font-bold">{ins.location}</span>
                </div>
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <span>Flight Experience:</span>
                  <span className="text-amber-700 dark:text-gold-300 font-bold">{ins.hours}</span>
                </div>
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <span>Utilization Rate:</span>
                  <span className="text-amber-700 dark:text-amber-400 font-bold">{ins.utilizationRate}%</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 py-2.5 rounded-xl border border-amber-900/15 dark:border-white/10 bg-slate-100 dark:bg-navy-950 hover:bg-slate-200 dark:hover:bg-navy-800 font-display text-xs text-slate-900 dark:text-white font-bold transition-colors">
              Assign Simulator Block
            </button>
          </TiltCard>
        ))}
      </div>

      {inviteModal && (
        <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 select-none">
          <div className="w-full max-w-md p-6 rounded-3xl border border-amber-500/40 bg-white dark:bg-navy-900 shadow-2xl text-slate-900 dark:text-white">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-4">
              <h3 className="font-display text-lg font-bold flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <UserCheck className="w-5 h-5" /> Invite Flight Staff
              </h3>
              <button onClick={() => setInviteModal(false)} className="text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 font-body text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Work Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="instructor@rsaos.app"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-white outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Instructor Designation</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-white outline-none focus:border-amber-500 text-xs font-bold"
                >
                  <option value="Chief Sim Instructor">Chief Sim Instructor</option>
                  <option value="Ground School Instructor">Ground School Instructor</option>
                  <option value="Checkride Examiner">Checkride Examiner</option>
                </select>
              </div>

              <button
                onClick={() => {
                  sound.play('chime');
                  setInviteModal(false);
                }}
                className="w-full py-3.5 rounded-xl bg-amber-500 dark:bg-amber-400 text-slate-950 font-bold text-xs mt-2"
              >
                Dispatch Staff Invitation Token
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
