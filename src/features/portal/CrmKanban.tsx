import React, { useState } from 'react';
import { DndContext, useSensor, useSensors, PointerSensor, TouchSensor, DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { Filter, Phone, Calendar, X, MapPin, LayoutGrid, List, CheckCircle2, CreditCard, Sparkles, Send } from 'lucide-react';
import { fetchLeads, updateLeadStage } from '../../lib/api/client';
import { CrmLead } from '../../types/domain';
import { sound } from '../../lib/sound';
import { FlightPathHero } from '../../components/motion/FlightPathHero';

export function CrmKanban() {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  const [board, setBoard] = useState<{ [key: string]: CrmLead[] }>(() => {
    const cols: { [key: string]: CrmLead[] } = {
      'New Lead': [],
      Contacted: [],
      Counseling: [],
      Documents: [],
      'Fee Paid': [],
      Enrolled: [],
      Lost: [],
    };
    seedLeads.forEach((lead) => {
      if (cols[lead.stage]) {
        cols[lead.stage].push(lead);
      }
    });
    return cols;
  });

  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<CrmLead | null>(null);
  const [enrollModalLead, setEnrollModalLead] = useState<CrmLead | null>(null);
  const [enrollStep, setEnrollStep] = useState<'checklist' | 'idcard'>('checklist');
  const [checklist, setChecklist] = useState({
    medicalClass2: true,
    dgcaDocs: true,
    initialFeeDeposit: true,
    parentConsent: true,
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } })
  );

  const handleDragStart = (event: DragStartEvent) => {
    sound.play('click');
    setActiveCardId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const sourceCol = Object.keys(board).find((col) =>
      board[col].some((card) => card.id === active.id)
    );
    const destCol = String(over.id);

    if (sourceCol && destCol && sourceCol !== destCol && board[destCol]) {
      sound.play('whoosh');
      const cardToMove = board[sourceCol].find((card) => card.id === active.id);
      if (cardToMove) {
        const updatedCard = { ...cardToMove, stage: destCol as CrmLead['stage'] };
        setBoard((prev) => ({
          ...prev,
          [sourceCol]: prev[sourceCol].filter((c) => c.id !== active.id),
          [destCol]: [...prev[destCol], updatedCard],
        }));

        if (destCol === 'Enrolled') {
          sound.play('chime');
          setEnrollStep('checklist');
          setEnrollModalLead(updatedCard);
        }
      }
    }
  };

  const allLeads = Object.values(board).flat();

  return (
    <div className="flex flex-col gap-6 select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">ADMISSIONS / CRM PIPELINE</span>
          <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Admissions CRM & Lead Pipeline</h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Board / List View Toggle (§9.3) */}
          <div className="flex items-center p-1 rounded-xl bg-slate-200 dark:bg-navy-950 border border-slate-300 dark:border-white/10 font-mono text-xs">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition-all ${
                viewMode === 'kanban' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-700 dark:text-slate-400'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Kanban Board
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition-all ${
                viewMode === 'list' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-700 dark:text-slate-400'
              }`}
            >
              <List className="w-3.5 h-3.5" /> Lead Table List
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: KANBAN BOARD */}
      {viewMode === 'kanban' && (
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="flex gap-4 overflow-x-auto pb-4 min-h-[600px]">
            {Object.keys(board).map((colName) => (
              <div
                key={colName}
                id={colName}
                className="w-72 shrink-0 p-4 rounded-3xl border-2 border-amber-900/15 dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-xl flex flex-col gap-3 shadow-sm"
              >
                <div className="flex items-center justify-between pb-2 border-b border-amber-900/10 dark:border-white/10 font-mono text-xs font-bold text-slate-950 dark:text-white">
                  <span>{colName}</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-950 dark:text-gold-300 text-[10px]">
                    {board[colName].length}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {board[colName].map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="p-4 rounded-2xl border-2 border-amber-500/30 bg-white dark:bg-navy-950 hover:border-amber-500 hover:shadow-md cursor-pointer transition-all flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold">
                        <span className="text-amber-800 dark:text-gold-400">{lead.id}</span>
                        <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-900 dark:text-sky-300">{lead.location}</span>
                      </div>

                      <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white">{lead.name}</h4>
                      <p className="font-mono text-xs text-slate-600 dark:text-slate-400 font-bold">{lead.programInterest}</p>

                      <div className="pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between font-mono text-[10px] text-slate-500 font-bold">
                        <span>Source: {lead.source}</span>
                        <span className="text-emerald-700 dark:text-emerald-400">SLA: 2h</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DndContext>
      )}

      {/* VIEW 2: LEAD MANAGEMENT LIST VIEW WITH SLA CHIPS (§9.3) */}
      {viewMode === 'list' && (
        <div className="p-6 rounded-3xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-xl shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-body text-xs">
              <thead className="border-b-2 border-[#C4B196] dark:border-white/10 text-slate-700 dark:text-slate-400 font-mono font-bold">
                <tr>
                  <th className="py-3 px-3">LEAD CODE</th>
                  <th className="py-3 px-3">PROSPECT NAME</th>
                  <th className="py-3 px-3">LOCATION</th>
                  <th className="py-3 px-3">PROGRAM INTEREST</th>
                  <th className="py-3 px-3">STAGE</th>
                  <th className="py-3 px-3">SLA REMINDER</th>
                  <th className="py-3 px-3 text-right">INLINE ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C4B196]/40 dark:divide-white/5 font-bold">
                {allLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-amber-500/10 transition-colors">
                    <td className="py-3.5 px-3 font-mono text-amber-800 dark:text-gold-400">{lead.id}</td>
                    <td className="py-3.5 px-3 text-slate-950 dark:text-white font-bold">{lead.name}</td>
                    <td className="py-3.5 px-3 font-mono text-sky-800 dark:text-sky-400">{lead.location}</td>
                    <td className="py-3.5 px-3 text-slate-800 dark:text-slate-200">{lead.programInterest}</td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-950 dark:text-gold-300 font-mono text-[10px]">
                        {lead.stage}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-950 dark:text-emerald-300 font-mono text-[10px] flex items-center gap-1 w-max">
                        <Calendar className="w-3 h-3 text-emerald-700" /> Due in 2h
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            sound.play('click');
                            alert(`Log Call Outcome for ${lead.name}`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-navy-950 hover:bg-slate-300 text-slate-900 dark:text-white font-mono text-[10px]"
                        >
                          Log Call
                        </button>
                        <button
                          onClick={() => {
                            sound.play('chime');
                            alert(`Follow-up sent to ${lead.name}`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-mono text-[10px]"
                        >
                          Send Follow-up
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADMISSION -> DIGITAL ID HANDOFF MODAL (§9.3, §14.3) */}
      {enrollModalLead && (
        <div className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 select-none">
          <div className="w-full max-w-lg p-8 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-2xl text-slate-950 dark:text-white relative">
            <button onClick={() => setEnrollModalLead(null)} className="absolute top-6 right-6 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>

            {enrollStep === 'checklist' ? (
              (() => {
                const isAllChecked = checklist.medicalClass2 && checklist.dgcaDocs && checklist.initialFeeDeposit;
                return (
                  <div className="flex flex-col gap-5">
                    <div className="text-center">
                      <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold uppercase tracking-widest">ADMISSION WORKFLOW</span>
                      <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white mt-1">Enrollment Verification Checklist</h3>
                      <p className="font-mono text-xs text-slate-600 dark:text-slate-400 mt-1 font-bold">Verifying files for {enrollModalLead.name}</p>
                    </div>

                    <div className="flex flex-col gap-3 font-body text-xs font-bold my-2">
                      <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-100 dark:bg-navy-950 border border-slate-300 dark:border-white/10 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checklist.medicalClass2}
                          onChange={(e) => setChecklist({ ...checklist, medicalClass2: e.target.checked })}
                          className="w-5 h-5 accent-emerald-500"
                        />
                        <span>Class 2 DGCA Medical Verification Cleared</span>
                      </label>

                      <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-100 dark:bg-navy-950 border border-slate-300 dark:border-white/10 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checklist.dgcaDocs}
                          onChange={(e) => setChecklist({ ...checklist, dgcaDocs: e.target.checked })}
                          className="w-5 h-5 accent-emerald-500"
                        />
                        <span>DGCA National Identity & Passport File Verified</span>
                      </label>

                      <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-100 dark:bg-navy-950 border border-slate-300 dark:border-white/10 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checklist.initialFeeDeposit}
                          onChange={(e) => setChecklist({ ...checklist, initialFeeDeposit: e.target.checked })}
                          className="w-5 h-5 accent-emerald-500"
                        />
                        <span>Initial Training Fee / Bank Loan Voucher Confirmed</span>
                      </label>
                    </div>

                    <button
                      disabled={!isAllChecked}
                      onClick={() => {
                        if (!isAllChecked) return;
                        sound.play('chime');
                        setEnrollStep('idcard');
                      }}
                      className={`w-full py-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all ${
                        isAllChecked
                          ? 'bg-emerald-500 text-slate-950 cursor-pointer hover:bg-emerald-400'
                          : 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{isAllChecked ? 'Generate Admission CAD-1042 & Issue Digital ID' : 'Verify All 3 Checklist Items to Issue ID'}</span>
                    </button>
                  </div>
                );
              })()
            ) : (
              <div className="flex flex-col items-center text-center gap-4">
                <FlightPathHero />
                <span className="font-mono text-xs text-emerald-800 dark:text-emerald-400 font-bold uppercase tracking-widest">ENROLMENT SUCCESSFUL 🎉</span>
                <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Cadet Official Digital ID Issued</h3>
                
                <div className="w-full p-5 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-400 text-slate-950 font-mono text-xs font-bold shadow-xl text-left border-2 border-white">
                  <div className="flex justify-between items-center mb-4">
                    <span>RSA OS PILOT ACADEMY</span>
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div className="text-lg font-bold">{enrollModalLead.name}</div>
                  <div className="text-xs">ID: CAD-1042 · {enrollModalLead.programInterest}</div>
                  <div className="mt-3 text-[10px] opacity-80">VERIFIED DGCA CADET · MUMBAI HQ</div>
                </div>

                <button
                  onClick={() => setEnrollModalLead(null)}
                  className="w-full py-3.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold text-xs mt-2"
                >
                  Close & Return to CRM Board
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
