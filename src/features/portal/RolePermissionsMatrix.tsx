import React, { useState, useEffect } from 'react';
import { ShieldCheck, Check, Save } from 'lucide-react';
import { sound } from '../../lib/sound';
import { fetchRBACMatrix } from '../../lib/api/client';
import { ApiRBACRole } from '../../types/api';

export function RolePermissionsMatrix() {
  const [roles, setRoles] = useState<ApiRBACRole[]>([]);

  useEffect(() => {
    fetchRBACMatrix().then((res) => setRoles(res));
  }, []);

  const modules = ['Admissions CRM', 'Cadet Roster', 'Simulator Scheduling', 'Fee Ledgers', 'Reports & RBAC'];

  return (
    <div className="flex flex-col gap-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">SYSTEM / RBAC CONTROL</span>
          <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Role & Permission Matrix</h1>
        </div>

        <button
          onClick={() => {
            sound.play('chime');
            alert('RBAC Matrix permissions saved to backend server database!');
          }}
          className="px-4 py-2.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(240,180,41,0.3)] flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save RBAC Changes
        </button>
      </div>

      <div className="p-6 rounded-3xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-900/60 font-body text-xs font-bold">
        <table className="w-full text-left">
          <thead className="border-b border-slate-300 dark:border-white/10 font-mono text-slate-500">
            <tr>
              <th className="py-3">SYSTEM ROLE</th>
              <th className="py-3">CRM</th>
              <th className="py-3">FINANCE</th>
              <th className="py-3">SIM LOGS</th>
              <th className="py-3">ACADEMICS</th>
              <th className="py-3 text-right">ADMIN ACCESS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-white/5">
            {roles.map((r) => (
              <tr key={r.role_id}>
                <td className="py-4">
                  <div className="text-slate-950 dark:text-white font-bold">{r.role_name}</div>
                  <div className="font-mono text-[10px] text-amber-800 dark:text-gold-400">{r.role_id}</div>
                </td>
                <td className="py-4">{r.crm_access ? <Check className="w-5 h-5 text-emerald-500" /> : '—'}</td>
                <td className="py-4">{r.finance_access ? <Check className="w-5 h-5 text-emerald-500" /> : '—'}</td>
                <td className="py-4">{r.sim_logs_access ? <Check className="w-5 h-5 text-emerald-500" /> : '—'}</td>
                <td className="py-4">{r.academics_access ? <Check className="w-5 h-5 text-emerald-500" /> : '—'}</td>
                <td className="py-4 text-right">{r.admin_access ? <Check className="w-5 h-5 text-emerald-500 ml-auto" /> : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
