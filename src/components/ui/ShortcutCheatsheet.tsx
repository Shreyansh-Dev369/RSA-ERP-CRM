import React from 'react';
import { X, Keyboard } from 'lucide-react';

interface ShortcutCheatsheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShortcutCheatsheet({ isOpen, onClose }: ShortcutCheatsheetProps) {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '⌘ K / Ctrl K', desc: 'Open Command Palette' },
    { key: '?', desc: 'Show Keyboard Shortcuts' },
    { key: 'G then D', desc: 'Go to Overview Dashboard' },
    { key: 'G then C', desc: 'Go to Admissions CRM' },
    { key: 'N', desc: 'New Record in current view' },
    { key: 'Esc', desc: 'Close open overlay or modal' },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[99995] flex items-center justify-center bg-black/75 backdrop-blur-md px-4 select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-gold-400/40 bg-navy-900/95 p-6 shadow-2xl text-white"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <Keyboard className="w-5 h-5 text-gold-400" />
            <h3 className="font-display text-lg font-bold">Keyboard Shortcuts</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3 font-body">
          {shortcuts.map((s) => (
            <div key={s.key} className="flex items-center justify-between py-1.5 border-b border-white/5">
              <span className="text-xs text-slate-300">{s.desc}</span>
              <kbd className="font-mono text-xs bg-navy-800 border border-white/15 px-2.5 py-1 rounded text-gold-300">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
