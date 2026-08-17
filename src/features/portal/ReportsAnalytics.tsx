import React, { useState, useEffect } from 'react';
import { BarChart3, Download, Check, FileSpreadsheet } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';
import { sound } from '../../lib/sound';

export function ReportsAnalytics() {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [reportData, setReportData] = useState<any>(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/reports/revenue-trend')
      .then((res) => res.json())
      .then((data) => setReportData(data))
      .catch(() => {});
  }, []);

  const reports = [
    { id: 'REP-01', title: 'Admissions & Conversion Funnel Report', desc: 'Monthly lead intake, counselor performance, and channel conversion percentages.', accent: 'rose' as const },
    { id: 'REP-02', title: 'Revenue & Loan Partner Disbursement Ledger', desc: 'Fee collections, bank EMI disbursements, and overdue account summaries.', accent: 'emerald' as const },
    { id: 'REP-03', title: 'DGCA Exam & Ground School Pass Rate Analysis', desc: 'Navigation, Meteorology, and Air Regs student pass rates across wings.', accent: 'violet' as const },
    { id: 'REP-04', title: 'Simulator & Aircraft Utilization Telemetry', desc: 'A320, B737, and ATR72 bay flight hour utilization logs per instructor.', accent: 'gold' as const },
  ];

  const handleDownload = (id: string) => {
    sound.play('click');
    setDownloading(id);
    setTimeout(() => {
      sound.play('chime');
      setDownloading(null);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 select-none">
      <div>
        <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">SYSTEM / ANALYTICS & EXPORTS</span>
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Reports & Analytics Hub</h1>
      </div>

      {reportData && (
        <div className="p-6 rounded-3xl border-2 border-emerald-500/40 bg-emerald-500/10 backdrop-blur-xl flex justify-between items-center font-mono text-xs font-bold">
          <div>
            <div className="text-slate-950 dark:text-white text-base">REAL SQL REVENUE TELEMETRY</div>
            <div className="text-emerald-700 dark:text-emerald-400 mt-1">Total Invoiced: ₹{reportData.total_invoiced.toLocaleString('en-IN')} · Collection Rate: {reportData.collected_pct}%</div>
          </div>
          <div className="flex gap-4">
            {reportData.monthly_trend.map((m: any) => (
              <div key={m.month} className="p-3 rounded-2xl bg-white dark:bg-navy-950 text-center">
                <span className="block text-[10px] text-slate-500">{m.month}</span>
                <span className="text-amber-800 dark:text-gold-400">₹{(m.revenue / 100000).toFixed(1)}L</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((r) => (
          <TiltCard key={r.id} accentColor={r.accent} className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-xs text-amber-800 dark:text-gold-400 font-bold mb-2">
                <span>{r.id}</span>
                <span className="flex items-center gap-1"><FileSpreadsheet className="w-4 h-4" /> CSV / PDF</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{r.title}</h3>
              <p className="font-body text-xs text-slate-600 dark:text-slate-400 mt-2 font-normal">{r.desc}</p>
            </div>

            <button
              onClick={() => handleDownload(r.id)}
              disabled={downloading === r.id}
              className="mt-6 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-navy-950 font-mono text-xs font-bold flex items-center justify-center gap-2"
            >
              {downloading === r.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Download className="w-4 h-4 text-amber-700" />}
              {downloading === r.id ? 'Exporting File...' : 'Download Report CSV'}
            </button>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
