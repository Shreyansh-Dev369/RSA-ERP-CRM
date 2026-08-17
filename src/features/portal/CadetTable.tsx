import React, { useState } from 'react';
import { Search, Download, CheckSquare, Square, MapPin } from 'lucide-react';
import { fetchStudents } from '../../lib/api/client';
const locations = ['Mumbai', 'Ahmedabad', 'Bengaluru', 'Delhi', 'International'];
import { Location } from '../../types/domain';
import { sound } from '../../lib/sound';

export function CadetTable() {
  const [query, setQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<Location | 'All'>('All');
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const filtered = seedCadets.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(query.toLowerCase()) || c.id.toLowerCase().includes(query.toLowerCase());
    const matchesLocation = selectedLocation === 'All' || c.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  const toggleSelect = (id: string) => {
    sound.play('tick');
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((r) => r !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">CADET RECORDS / ROSTER (50 CADETS)</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">Flight Cadet Master Roll</h1>
        </div>

        <button className="px-4 py-2.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(240,180,41,0.3)]">
          + Enroll New Cadet
        </button>
      </div>

      {/* Table Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-amber-900/15 dark:border-white/10 bg-white/80 dark:bg-navy-900/60 backdrop-blur-xl shadow-sm">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter cadets by name or ID..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-amber-900/15 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-xs font-body text-slate-900 dark:text-white outline-none focus:border-amber-500 dark:focus:border-gold-400"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-mono text-xs text-slate-700 dark:text-slate-300 font-bold">
            <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-gold-400" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value as Location | 'All')}
              className="px-3 py-1.5 rounded-xl border border-amber-900/15 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-xs text-slate-900 dark:text-white outline-none font-bold"
            >
              <option value="All">All Locations ({seedCadets.length})</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <button className="px-3 py-2 rounded-xl border border-amber-900/15 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-xs font-mono text-slate-700 dark:text-slate-300 font-bold flex items-center gap-2">
            <Download className="w-3.5 h-3.5 text-amber-600 dark:text-gold-400" /> Export Roll
          </button>
        </div>
      </div>

      {/* Mobile Stacked Card View (< md) */}
      <div className="flex flex-col gap-3 md:hidden">
        {filtered.slice(0, 15).map((c) => (
          <div key={c.id} className="p-4 rounded-2xl border border-amber-900/15 dark:border-white/10 bg-white dark:bg-navy-900 shadow-sm flex flex-col gap-2 font-body text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-800 dark:text-gold-400 font-mono font-bold flex items-center justify-center text-xs">
                  {c.avatarInitials}
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">{c.name}</div>
                  <div className="font-mono text-[10px] text-slate-500">{c.id} · {c.location}</div>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${c.status === 'Current' ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400' : 'bg-sky-500/20 text-sky-700 dark:text-sky-400'}`}>
                {c.status}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-white/5 font-mono text-xs">
              <span className="text-slate-500 font-bold">{c.program}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">{c.feesPaid}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Main Data Table (>= md) */}
      <div className="hidden md:block rounded-2xl border border-amber-900/15 dark:border-white/10 bg-white/80 dark:bg-navy-900/60 backdrop-blur-xl overflow-x-auto shadow-sm">
        <table className="w-full text-left font-body text-xs">
          <thead className="border-b border-amber-900/15 dark:border-white/10 bg-slate-100 dark:bg-navy-950/80 text-slate-600 dark:text-slate-400 font-mono">
            <tr>
              <th className="py-3.5 px-4 w-10"></th>
              <th className="py-3.5 px-4">CADET</th>
              <th className="py-3.5 px-4">HUB</th>
              <th className="py-3.5 px-4">PROGRAM TRACK</th>
              <th className="py-3.5 px-4">LOGGED HOURS</th>
              <th className="py-3.5 px-4">DGCA MEDICAL</th>
              <th className="py-3.5 px-4">STATUS</th>
              <th className="py-3.5 px-4 text-right">FEES PAID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-900/10 dark:divide-white/5">
            {filtered.slice(0, 15).map((c) => {
              const isSelected = selectedRows.includes(c.id);
              return (
                <tr
                  key={c.id}
                  className={`hover:bg-amber-500/5 dark:hover:bg-white/5 transition-colors ${isSelected ? 'bg-amber-500/10 dark:bg-gold-400/10' : ''}`}
                >
                  <td className="py-3.5 px-4">
                    <button onClick={() => toggleSelect(c.id)} className="text-slate-400 hover:text-amber-600 dark:hover:text-gold-400">
                      {isSelected ? <CheckSquare className="w-4 h-4 text-amber-600 dark:text-gold-400" /> : <Square className="w-4 h-4" />}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 dark:bg-gold-400/10 text-amber-800 dark:text-gold-400 font-mono font-bold flex items-center justify-center text-xs">
                      {c.avatarInitials}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">{c.name}</div>
                      <div className="font-mono text-[10px] text-slate-500">{c.id}</div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-sky-600 dark:text-sky-400 font-bold">{c.location}</td>
                  <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300 font-medium">{c.program}</td>
                  <td className="py-3.5 px-4 font-mono text-amber-700 dark:text-gold-300 font-bold">{c.hoursLogged}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-400">{c.medical}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold ${
                        c.status === 'Current'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                          : c.status === 'Graduated'
                          ? 'bg-sky-500/15 text-sky-700 dark:text-sky-400 border border-sky-500/30'
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">{c.feesPaid}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length > 15 && (
          <div className="p-3 text-center border-t border-amber-900/15 dark:border-white/10 font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-navy-950/40 font-bold">
            Showing 15 of {filtered.length} Cadets · Scroll or filter for more
          </div>
        )}
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedRows.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl border border-amber-500/40 dark:border-gold-400/40 bg-white/95 dark:bg-navy-900/95 backdrop-blur-2xl shadow-2xl flex items-center gap-4 text-slate-900 dark:text-white font-mono text-xs animate-in slide-in-from-bottom duration-200 select-none">
          <span className="font-bold">{selectedRows.length} Cadets Selected</span>
          <button className="px-3 py-1.5 rounded-lg bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold">
            Export Selected
          </button>
          <button className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-navy-800 text-slate-900 dark:text-white font-bold">
            Dispatch Exam Brief
          </button>
        </div>
      )}
    </div>
  );
}
