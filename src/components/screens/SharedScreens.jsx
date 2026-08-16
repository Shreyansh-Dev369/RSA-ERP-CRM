import React from 'react';
import { Bell, AlertTriangle, CheckCircle2, X, Volume2, VolumeX } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { sound } from '../../lib/sound';

export const NotificationPanel = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const notifications = [
    { id: 1, title: 'Sim Session Confirmed', desc: 'Capt. R. Sharma approved ALSIM-250 for today 02:00 PM', time: '10m ago', module: 'teacher' },
    { id: 2, title: 'Gold Payment Received', desc: 'Receipt #RCP-2026-104 reconciled for $4,500.00', time: '1h ago', module: 'accounts' },
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white dark:bg-ink-900 border-l border-ink-900/10 dark:border-white/10 shadow-2xl p-6 flex flex-col justify-between animate-in slide-in-from-right duration-200">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-ink-900/10 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-teal-500" />
            <h3 className="text-base font-bold font-display text-ink-900 dark:text-white">Notifications</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-ink-500 hover:text-ink-900 dark:hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className="p-3 rounded-xl bg-paper-tint dark:bg-white/5 border border-ink-900/5 dark:border-white/10 space-y-1">
              <div className="flex items-center justify-between">
                <Badge module={n.module} size="sm">{n.module}</Badge>
                <span className="text-[10px] font-mono text-ink-500">{n.time}</span>
              </div>
              <h4 className="text-xs font-bold text-ink-900 dark:text-white">{n.title}</h4>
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

export const SettingsScreen = () => {
  const [isMuted, setIsMuted] = React.useState(sound.isMuted());

  const toggleSound = () => {
    sound.setMuted(!isMuted);
    setIsMuted(!isMuted);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">System & UI Preferences</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Control sound effects, motion preferences, and role permissions.</p>
        </div>
      </div>

      {/* Sound Design Toggle (§3.8) */}
      <Card variant="flat" className="p-5 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold font-display text-ink-900 dark:text-white">Procedural Web Audio Sound</h3>
          <p className="text-xs text-ink-500 font-sans">Play soft click, tick, and 2-note confirm chimes on action milestones.</p>
        </div>
        <Button
          variant={isMuted ? "secondary" : "primary"}
          size="sm"
          icon={isMuted ? VolumeX : Volume2}
          onClick={toggleSound}
        >
          {isMuted ? "Audio Muted" : "Audio Active"}
        </Button>
      </Card>
    </div>
  );
};

export const Error404Screen = ({ onGoHome }) => (
  <div className="w-full min-h-[400px] flex flex-col items-center justify-center text-center p-6 space-y-4">
    <div className="w-16 h-16 rounded-2xl bg-module-alert/10 text-module-alert flex items-center justify-center border border-module-alert/30">
      <AlertTriangle className="w-8 h-8" />
    </div>
    <Badge module="alert">404 BEACON LOST</Badge>
    <h2 className="text-2xl font-extrabold font-display text-ink-900 dark:text-white">Waypoint Not Found</h2>
    <Button variant="primary" size="md" onClick={onGoHome}>Return to Command Deck</Button>
  </div>
);
