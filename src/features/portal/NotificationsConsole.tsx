import React, { useState } from 'react';
import { Bell, Send } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';
import { useNotifications, postNotification } from '../../lib/api/client';
import { sound } from '../../lib/sound';

export function NotificationsConsole() {
  const { data: logs } = useNotifications();
  const [recipient, setRecipient] = useState('CAD-1001');
  const [text, setText] = useState('');

  const rules = [
    { trigger: 'Fee Due Reminder (7 Days Prior)', channel: 'Email + SMS', target: 'Enrolled Cadets', status: 'Active' },
    { trigger: 'DGCA Class 1 Medical Renewal Alert', channel: 'Email + WhatsApp (Phase 2)', target: 'Cadets & Instructors', status: 'Active' },
    { trigger: 'Simulator Slot Booking Confirmation', channel: 'SMS Instant', target: 'Assigned Cadet', status: 'Active' },
  ];

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text) return;
    sound.play('chime');
    await postNotification(recipient, text, 'In-App');
    setText('');
    alert(`Notification dispatched to ${recipient}!`);
  };

  return (
    <div className="flex flex-col gap-8 select-none">
      <div>
        <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">SYSTEM / NOTIFICATIONS ENGINE</span>
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Notifications Console & Dispatch Logs</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl border-2 border-sky-400 bg-sky-500/10 backdrop-blur-xl shadow-md">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-sky-400" /> Automated Trigger Rules
          </h3>
          <div className="flex flex-col gap-3 font-body text-xs font-bold">
            {rules.map((r, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/5 flex justify-between items-center">
                <div>
                  <div className="text-slate-950 dark:text-white">{r.trigger}</div>
                  <div className="font-mono text-[10px] text-slate-500">{r.channel} · Target: {r.target}</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-800 text-[10px] font-mono">{r.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-md">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2 mb-4">
            <Send className="w-5 h-5 text-amber-500" /> Dispatch System Notification
          </h3>
          <form onSubmit={handleSendBroadcast} className="flex flex-col gap-3 font-body text-xs font-bold">
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Target Recipient (Cadet ID / Staff)..."
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white"
            />
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Notification alert body..."
              rows={2}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white"
            />
            <button type="submit" className="py-3 rounded-xl bg-amber-500 text-slate-950 font-bold">
              Send Live Dispatch Notification
            </button>
          </form>
        </div>
      </div>

      <div className="p-6 rounded-3xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-900/60 font-body text-xs font-bold">
        <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-4">Real Dispatch Logs ({logs.length})</h3>
        <div className="flex flex-col gap-3">
          {logs.map((log, i) => (
            <div key={i} className="p-3.5 rounded-2xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/5 flex justify-between items-center">
              <div>
                <span className="font-mono text-amber-800 dark:text-gold-400 text-[10px]">RECIPIENT: {log.recipient}</span>
                <div className="text-slate-950 dark:text-white text-sm">{log.text}</div>
              </div>
              <span className="font-mono text-[10px] text-slate-500">{log.time} · {log.channel}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
