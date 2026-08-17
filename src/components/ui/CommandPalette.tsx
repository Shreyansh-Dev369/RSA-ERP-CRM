import React, { useEffect } from 'react';
import { Command } from 'cmdk';
import { Search, LayoutDashboard, Users, GraduationCap, CalendarDays, CircleDollarSign, FileText, Settings, Plus, Sparkles } from 'lucide-react';
import { sound } from '../../lib/sound';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRoute: (route: string) => void;
  onQuickAction: (actionId: string) => void;
}

export function CommandPalette({ isOpen, onClose, onSelectRoute, onQuickAction }: CommandPaletteProps) {
  useEffect(() => {
    if (isOpen) sound.play('whoosh');
  }, [isOpen]);

  if (!isOpen) return null;

  const items = [
    { id: 'overview', label: 'Go to Overview Dashboard', category: 'Navigation', icon: LayoutDashboard },
    { id: 'crm', label: 'Go to Admissions CRM Kanban', category: 'Navigation', icon: Users },
    { id: 'students', label: 'Go to Cadet Roster & DGCA Records', category: 'Navigation', icon: GraduationCap },
    { id: 'schedule', label: 'Go to Simulator & Classroom Matrix', category: 'Navigation', icon: CalendarDays },
    { id: 'finance', label: 'Go to Fee Ledgers & Loan Assistance', category: 'Navigation', icon: CircleDollarSign },
    { id: 'documents', label: 'Go to Digital Credential Vault', category: 'Navigation', icon: FileText },
    { id: 'settings', label: 'Go to Command Settings', category: 'Navigation', icon: Settings },
    
    // Actions
    { id: 'action-cadet', label: 'Quick Action: Enroll New Cadet', category: 'Actions', icon: Plus },
    { id: 'action-payment', label: 'Quick Action: Record Fee Collection', category: 'Actions', icon: Plus },
    { id: 'action-sim', label: 'Quick Action: Reserve Simulator Slot', category: 'Actions', icon: Plus },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[99990] flex items-start justify-center pt-24 bg-black/70 backdrop-blur-md px-4 select-none animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-gold-400/30 bg-navy-900/95 backdrop-blur-2xl shadow-2xl overflow-hidden text-white"
      >
        <Command label="RSA OS Command Palette" className="w-full">
          <div className="flex items-center border-b border-white/10 px-4 py-3">
            <Search className="w-5 h-5 text-gold-400 shrink-0 mr-3" />
            <Command.Input
              autoFocus
              placeholder="Search cadets, leads, simulator slots, invoices..."
              className="w-full bg-transparent text-xs font-body outline-none placeholder:text-slate-500 text-white"
            />
            <kbd className="font-mono text-[10px] bg-navy-800 border border-white/10 px-2 py-1 rounded text-slate-400">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-96 overflow-y-auto p-2">
            <Command.Empty className="p-6 text-center text-xs text-slate-400 font-mono">
              No matching flight records or commands found.
            </Command.Empty>

            <Command.Group heading="QUICK WORKSPACES" className="px-2 py-1 font-mono text-[10px] text-gold-400 tracking-wider">
              {items
                .filter((i) => i.category === 'Navigation')
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <Command.Item
                      key={item.id}
                      onSelect={() => {
                        sound.play('click');
                        onSelectRoute(item.id);
                        onClose();
                      }}
                      className="flex items-center justify-between p-3 rounded-xl text-xs hover:bg-gold-400/15 hover:text-gold-300 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-gold-400" />
                        <span>{item.label}</span>
                      </div>
                      <span className="font-mono text-xs text-slate-500">↵</span>
                    </Command.Item>
                  );
                })}
            </Command.Group>

            <Command.Group heading="OPERATIONAL ACTIONS" className="px-2 py-1 font-mono text-[10px] text-amber-400 tracking-wider mt-2">
              {items
                .filter((i) => i.category === 'Actions')
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <Command.Item
                      key={item.id}
                      onSelect={() => {
                        sound.play('click');
                        onQuickAction(item.id);
                        onClose();
                      }}
                      className="flex items-center justify-between p-3 rounded-xl text-xs hover:bg-amber-500/15 hover:text-amber-300 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-amber-400" />
                        <span>{item.label}</span>
                      </div>
                      <span className="font-mono text-xs text-slate-500">↵</span>
                    </Command.Item>
                  );
                })}
            </Command.Group>
          </Command.List>

          <div className="border-t border-white/10 px-4 py-2 bg-navy-950/80 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" /> RSA OS Pilot Command Palette
            </span>
            <span>Use ↑ ↓ to navigate</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
