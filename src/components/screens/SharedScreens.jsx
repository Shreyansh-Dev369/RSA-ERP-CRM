import React from 'react';
import { Bell, Shield, Lock, AlertTriangle, Inbox, CheckCircle2, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

/**
 * 19. Shared — Notification Panel Drawer
 */
export const NotificationPanel = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const notifications = [
    { id: 1, title: 'Sim Session Confirmed', desc: 'Capt. R. Sharma approved ALSIM-250 for today 02:00 PM', time: '10m ago', module: 'teacher' },
    { id: 2, title: 'Gold Payment Received', desc: 'Receipt #RCP-2026-104 reconciled for $4,500.00', time: '1h ago', module: 'accounts' },
    { id: 3, title: 'CRM Enquiry Lead', desc: 'New prospective cadet inquiry for CPL Ground Batch', time: '2h ago', module: 'crm' },
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white border-l border-ink-900/10 shadow-2xl p-6 flex flex-col justify-between animate-in slide-in-from-right duration-200">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-ink-900/10">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-teal-500" />
            <h3 className="text-base font-bold font-display text-ink-900">Notifications</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-ink-500 hover:text-ink-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className="p-3 rounded-xl bg-paper-tint border border-ink-900/5 space-y-1">
              <div className="flex items-center justify-between">
                <Badge module={n.module} size="sm">{n.module}</Badge>
                <span className="text-[10px] font-mono text-ink-500">{n.time}</span>
              </div>
              <h4 className="text-xs font-bold text-ink-900">{n.title}</h4>
              <p className="text-xs text-ink-500 font-sans">{n.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Button variant="secondary" size="sm" onClick={onClose} className="w-full">
        Close Drawer
      </Button>
    </div>
  );
};

/**
 * Shared — Settings & Role Permission Matrix
 */
export const SettingsScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900">Role & Permission Control Matrix</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Granular access control settings across Admin, Teacher, and Cadet scopes.</p>
        </div>
        <Button variant="primary" size="sm">Save Permission State</Button>
      </div>

      <Card variant="flat" className="p-5 overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-ink-900/10 text-ink-500 uppercase">
              <th className="py-2">System Module</th>
              <th className="py-2 text-center">Admin Scope</th>
              <th className="py-2 text-center">Instructor Scope</th>
              <th className="py-2 text-center">Cadet Scope</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-900/5">
            {[
              { mod: 'Accounts & Gold Reconciliation', admin: true, teacher: false, student: false },
              { mod: 'Flight Simulator Timetable Grid', admin: true, teacher: true, student: false },
              { mod: 'Bulk Classroom Attendance', admin: true, teacher: true, student: false },
              { mod: 'Digital Pilot ID Pass View', admin: true, teacher: true, student: true },
            ].map((row, idx) => (
              <tr key={idx} className="hover:bg-paper-tint">
                <td className="py-3 font-semibold text-ink-900">{row.mod}</td>
                <td className="py-3 text-center">{row.admin ? <CheckCircle2 className="w-4 h-4 text-teal-500 inline" /> : '--'}</td>
                <td className="py-3 text-center">{row.teacher ? <CheckCircle2 className="w-4 h-4 text-teal-500 inline" /> : '--'}</td>
                <td className="py-3 text-center">{row.student ? <CheckCircle2 className="w-4 h-4 text-teal-500 inline" /> : '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

/**
 * 404 Error Screen
 */
export const Error404Screen = ({ onGoHome }) => {
  return (
    <div className="w-full min-h-[500px] flex flex-col items-center justify-center text-center p-6 space-y-4">
      <div className="w-20 h-20 rounded-3xl bg-module-alert/10 text-module-alert flex items-center justify-center border border-module-alert/30">
        <AlertTriangle className="w-10 h-10 stroke-[2]" />
      </div>
      <Badge module="alert">404 AIRFIELD BEACON LOST</Badge>
      <h2 className="text-3xl font-extrabold font-display text-ink-900">Way-point Not Found in Flight Plan</h2>
      <p className="text-xs text-ink-500 font-sans max-w-md">
        The requested system route or cadet file coordinates could not be located.
      </p>
      <Button variant="primary" size="md" onClick={onGoHome}>
        Return to Mission Control
      </Button>
    </div>
  );
};
