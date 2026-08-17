import React, { useState } from 'react';
import { Monitor, Bell, Sun, Moon } from 'lucide-react';
import { sound } from '../../lib/sound';

interface SettingsProps {
  dark: boolean;
  setDark: (dark: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export function Settings({ dark, setDark, soundEnabled, setSoundEnabled }: SettingsProps) {
  const [reduceGraphics, setReduceGraphics] = useState(false);
  const [emailDigest, setEmailDigest] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);

  return (
    <div className="flex flex-col gap-6 max-w-3xl select-none">
      <div>
        <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">PREFERENCES</span>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">Command Settings</h1>
      </div>

      <div className="flex flex-col gap-5 font-body text-xs">
        <div className="p-6 rounded-2xl border border-amber-900/15 dark:border-white/10 bg-white/80 dark:bg-navy-900/60 backdrop-blur-xl flex flex-col gap-4 shadow-sm">
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Monitor className="w-4 h-4 text-amber-600 dark:text-gold-400" /> Performance & Motion Controls
          </h3>

          <div className="flex items-center justify-between py-2 border-b border-amber-900/10 dark:border-white/5">
            <div>
              <span className="font-bold text-slate-900 dark:text-white">Reduce Graphics & Paper Airplane Motion Override</span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">Disables paper airplane flight path animations and 3D card tilt for low-end hardware.</p>
            </div>
            <input
              type="checkbox"
              checked={reduceGraphics}
              onChange={(e) => setReduceGraphics(e.target.checked)}
              className="w-5 h-5 accent-amber-500 dark:accent-gold-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-amber-900/10 dark:border-white/5">
            <div>
              <span className="font-bold text-slate-900 dark:text-white">UI Audio Sound Effects</span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">Tactile audio feedback on primary buttons and notifications.</p>
            </div>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => {
                const newState = sound.toggleSound(e.target.checked);
                setSoundEnabled(newState);
              }}
              className="w-5 h-5 accent-amber-500 dark:accent-gold-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2">
            <div>
              <span className="font-bold text-slate-900 dark:text-white">Theme Preference</span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">Toggle between Night-Flight Navy Dark and Clean Cream Light theme.</p>
            </div>
            <button
              onClick={() => setDark(!dark)}
              className="px-3 py-1.5 rounded-lg border border-amber-900/20 dark:border-white/10 bg-slate-100 dark:bg-navy-950 text-amber-800 dark:text-gold-400 font-mono font-bold flex items-center gap-2 shadow-sm"
            >
              {dark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
              <span>{dark ? 'Night-Flight Navy' : 'Cream Light'}</span>
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-amber-900/15 dark:border-white/10 bg-white/80 dark:bg-navy-900/60 backdrop-blur-xl flex flex-col gap-4 shadow-sm">
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-600 dark:text-gold-400" /> Dispatch Notification Channels
          </h3>

          <div className="flex items-center justify-between py-2 border-b border-amber-900/10 dark:border-white/5">
            <span className="font-bold text-slate-900 dark:text-white">Email Mission Brief Digest</span>
            <input
              type="checkbox"
              checked={emailDigest}
              onChange={(e) => setEmailDigest(e.target.checked)}
              className="w-5 h-5 accent-amber-500 dark:accent-gold-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-amber-900/10 dark:border-white/5">
            <span className="font-bold text-slate-900 dark:text-white">SMS Payment Alert Messages</span>
            <input
              type="checkbox"
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
              className="w-5 h-5 accent-amber-500 dark:accent-gold-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="font-bold text-slate-900 dark:text-white">WhatsApp Cadet Updates</span>
            <input
              type="checkbox"
              checked={whatsappUpdates}
              onChange={(e) => setWhatsappUpdates(e.target.checked)}
              className="w-5 h-5 accent-amber-500 dark:accent-gold-400 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
