import React from 'react';
import { CalendarCheck, AlertTriangle, UserX, CheckCircle } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';

export function AttendanceMonitoring() {
  const days = ['MON 18', 'TUE 19', 'WED 20', 'THU 21', 'FRI 22'];
  const batches = [
    { name: 'CPL BATCH 2026-A1', rates: [95, 92, 98, 88, 94] },
    { name: 'A320 SIM BLOCK 04', rates: [100, 100, 95, 90, 100] },
    { name: 'DGCA NAV GROUND 02', rates: [85, 78, 82, 70, 75], warning: true },
    { name: 'B737 TYPE RATING B2', rates: [92, 96, 90, 94, 98] },
  ];

  const defaulters = [
    { name: 'Dev Malhotra', id: 'CAD-1003', batch: 'DGCA NAV GROUND 02', rate: '68%', status: 'Warning Issued' },
    { name: 'Rohan Kapoor', id: 'CAD-1007', batch: 'DGCA NAV GROUND 02', rate: '72%', status: 'Notice Sent' },
    { name: 'Tanya Singhania', id: 'CAD-1012', batch: 'CPL BATCH 2026-A1', rate: '74%', status: 'Counseling Pending' },
  ];

  return (
    <div className="flex flex-col gap-8 select-none">
      <div>
        <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">ACADEMICS / ATTENDANCE HEATMAP</span>
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Attendance Rollup & Monitoring</h1>
      </div>

      {/* Heatmap Grid */}
      <div className="p-6 rounded-3xl border-2 border-[#0EA5E9] dark:border-sky-400/40 bg-[#E0F2FE] dark:bg-[#0A1828]/90 backdrop-blur-xl shadow-md">
        <div className="flex items-center justify-between pb-4 border-b border-[#0EA5E9]/30 dark:border-white/10 mb-6 font-mono text-xs">
          <span className="font-bold text-slate-950 dark:text-white text-sm flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-sky-700 dark:text-sky-400" /> WEEKLY ATTENDANCE HEATMAP RATE (%)
          </span>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-3 h-3 rounded bg-emerald-500" /> 90%+
            <span className="w-3 h-3 rounded bg-amber-500 ml-2" /> 80-89%
            <span className="w-3 h-3 rounded bg-rose-500 ml-2" /> &lt;80%
          </div>
        </div>

        <div className="grid grid-cols-6 gap-3 min-w-[650px] font-mono text-xs">
          <div className="text-slate-600 dark:text-slate-400 font-bold pb-2">BATCH / PROGRAM</div>
          {days.map((d) => (
            <div key={d} className="text-center text-slate-800 dark:text-slate-300 font-bold pb-2">
              {d}
            </div>
          ))}

          {batches.map((b) => (
            <React.Fragment key={b.name}>
              <div className="p-3 rounded-xl bg-[#BAE6FD] dark:bg-navy-950 border border-[#0EA5E9]/40 dark:border-white/10 font-bold text-slate-950 dark:text-white flex items-center">
                {b.name}
              </div>

              {b.rates.map((rate, i) => (
                <div
                  key={i}
                  className={`h-14 rounded-xl flex items-center justify-center font-bold text-white shadow-sm transition-transform hover:scale-105 ${
                    rate >= 90 ? 'bg-emerald-500' : rate >= 80 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                >
                  {rate}%
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Defaulter List */}
      <div className="p-6 rounded-3xl border-2 border-[#F43F5E] dark:border-rose-500/40 bg-[#FFE4E8] dark:bg-[#1F0E14]/90 backdrop-blur-xl shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2">
            <UserX className="w-5 h-5 text-rose-700 dark:text-rose-400" /> Low Attendance Defaulter Roster (&lt;75%)
          </h3>
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-950 dark:text-rose-300 border border-rose-500/40 font-bold">
            3 CADETS FLAGGED
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-body text-xs">
            <thead className="border-b-2 border-rose-500/30 text-rose-950 dark:text-rose-300 font-mono font-bold">
              <tr>
                <th className="py-3 px-2">CADET</th>
                <th className="py-3 px-2">BATCH</th>
                <th className="py-3 px-2">ATTENDANCE RATE</th>
                <th className="py-3 px-2 text-right">ACTION STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rose-500/20 dark:divide-white/10 font-bold">
              {defaulters.map((d) => (
                <tr key={d.id} className="hover:bg-rose-500/10 transition-colors">
                  <td className="py-3 px-2 text-slate-950 dark:text-white font-bold">{d.name} ({d.id})</td>
                  <td className="py-3 px-2 text-slate-800 dark:text-slate-300">{d.batch}</td>
                  <td className="py-3 px-2 font-mono text-rose-800 dark:text-rose-400">{d.rate}</td>
                  <td className="py-3 px-2 text-right">
                    <span className="px-2.5 py-1 rounded-lg bg-rose-500/25 text-rose-950 dark:text-rose-300 border border-rose-500/40 font-mono text-[10px]">
                      {d.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
