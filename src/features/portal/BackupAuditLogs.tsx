import React from 'react';
import { Database, ShieldAlert, CheckCircle, RefreshCw } from 'lucide-react';
import { sound } from '../../lib/sound';
import { useAuditLogs } from '../../lib/api/client';

export function BackupAuditLogs() {
  const { data: auditLogs } = useAuditLogs();

  return (
    <div className="flex flex-col gap-8 select-none">
      <div>
        <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">SYSTEM / INTEGRITY & AUDIT</span>
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Backup Status & Audit Logs</h1>
      </div>

      <div className="p-6 rounded-3xl border-2 border-emerald-500/40 bg-emerald-500/10 backdrop-blur-xl shadow-md flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-xs text-emerald-800 dark:text-emerald-400 font-bold uppercase">DATABASE SNAPSHOT STATUS</span>
            <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white">Encrypted Database Backup Active</h3>
            <p className="font-mono text-xs text-slate-700 dark:text-slate-300 font-bold mt-0.5">Last Automated Snapshot: 2026-08-17 03:00:00 UTC</p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-3xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-900/60 font-body text-xs font-bold">
        <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-4">Real Backend Audit Trails ({auditLogs.length})</h3>
        <div className="flex flex-col gap-3">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-4 rounded-2xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/5 flex items-center justify-between font-mono">
              <div>
                <span className="text-amber-800 dark:text-gold-400 font-bold text-xs">AUD-{log.id} · {log.actor}</span>
                <div className="text-slate-950 dark:text-white text-sm font-sans mt-0.5">{log.action}</div>
              </div>
              <span className="text-[10px] text-slate-500">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
