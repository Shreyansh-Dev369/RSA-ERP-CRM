import React, { useState, FormEvent, useEffect } from 'react';
import { CircleDollarSign, Clock, Plus, ChevronRight, X, Building2 } from 'lucide-react';
import { useToast } from '../../components/ui/ToastSystem';
import { sound } from '../../lib/sound';
import { fetchFees, postPayment } from '../../lib/api/client';
import { ApiFeeInvoice } from '../../types/api';

export function Finance() {
  const [modalOpen, setModalOpen] = useState(false);
  const [amount, setAmount] = useState('84000');
  const [cadetName, setCadetName] = useState('CAD-1001');
  const [invoices, setInvoices] = useState<ApiFeeInvoice[]>([]);
  const { addToast } = useToast();

  useEffect(() => {
    fetchFees().then((res) => setInvoices(res));
  }, []);

  const handleRecordPayment = async (e: FormEvent) => {
    e.preventDefault();
    sound.play('chime');
    setModalOpen(false);

    await postPayment('INV-8803', cadetName, `₹${amount}`);
    addToast(`Payment of ₹${Number(amount).toLocaleString('en-IN')} recorded for ${cadetName} ✓`, 'success');
    const updated = await fetchFees();
    setInvoices(updated);
  };

  const loanPartners = [
    { name: 'HDFC Credila', status: 'Active Partner', disbursed: '₹1.2 Cr', cadets: 18 },
    { name: 'ICICI Bank Flight Loan', status: 'Active Partner', disbursed: '₹85.0L', cadets: 12 },
    { name: 'Axis Bank Education', status: 'Active Partner', disbursed: '₹62.0L', cadets: 9 },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold tracking-widest uppercase">FINANCE & EDUCATION LOANS</span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">Fee & Loan Ledgers</h1>
        </div>

        <button
          onClick={() => {
            sound.play('click');
            setModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(31,175,122,0.3)] flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Record Payment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-emerald-500/30 bg-[#E6F4EA] dark:bg-emerald-950/30 backdrop-blur-xl flex flex-col justify-between hover:border-emerald-500 hover:shadow-[0_0_30px_rgba(31,175,122,0.35)] transition-all">
          <div>
            <span className="font-mono text-xs text-emerald-800 dark:text-slate-400 font-bold">MONTHLY ACADEMY COLLECTIONS</span>
            <div className="font-mono text-4xl font-bold text-slate-900 dark:text-white mt-2">₹1,86,43,200</div>
            <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold mt-1">↗ 18.6% increase compared to July</p>
          </div>

          <div className="mt-6 pt-4 border-t border-emerald-500/20 flex items-center justify-between font-mono text-xs">
            <span className="text-slate-700 dark:text-slate-400 font-bold">Target Progress:</span>
            <span className="font-bold text-amber-700 dark:text-gold-400">72% collected of ₹2.58 Cr due</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-amber-500/40 bg-[#FEF3C7] dark:bg-amber-950/30 backdrop-blur-xl flex items-start justify-between hover:border-amber-500 hover:shadow-[0_0_30px_rgba(245,166,35,0.35)] transition-all">
          <div>
            <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold uppercase tracking-widest">LIVE FEE INVOICES ({invoices.length})</span>
            <div className="flex flex-col gap-2 mt-3 font-mono text-xs">
              {invoices.slice(0, 3).map((inv) => (
                <div key={inv.id} className="flex justify-between items-center text-slate-950 dark:text-white">
                  <span>{inv.id} ({inv.cadet_id})</span>
                  <span className="text-emerald-600 font-bold">{inv.amount} ({inv.status})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-3xl border border-amber-500/20 bg-slate-100 dark:bg-navy-900/60 backdrop-blur-xl">
        <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold uppercase tracking-widest">BANK LOAN ASSISTANCE DISBURSEMENTS</span>
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1 mb-4">Education Loan Partners</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loanPartners.map((lp) => (
            <div key={lp.name} className="p-4 rounded-xl bg-amber-500/10 dark:bg-navy-950 border border-amber-500/20 dark:border-white/5 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-amber-600 dark:text-gold-400 shrink-0" />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{lp.name}</div>
                  <div className="text-[10px] text-slate-500 font-bold">{lp.cadets} Cadets Financed</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-emerald-600 dark:text-emerald-400">{lp.disbursed}</div>
                <div className="text-[10px] text-slate-500 font-bold">{lp.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 select-none">
          <div className="w-full max-w-md p-6 rounded-3xl border border-emerald-500/40 bg-white dark:bg-navy-900 shadow-2xl text-slate-900 dark:text-white">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-4">
              <h3 className="font-display text-lg font-bold flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <CircleDollarSign className="w-5 h-5" /> Record Fee Collection
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordPayment} className="flex flex-col gap-4 font-body text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Cadet ID</label>
                <input
                  type="text"
                  value={cadetName}
                  onChange={(e) => setCadetName(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 font-bold text-slate-950 dark:text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-slate-700 dark:text-slate-300 font-bold">Payment Amount (INR)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 font-mono font-bold text-slate-950 dark:text-white"
                />
              </div>

              <button type="submit" className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold mt-2">
                Submit & Issue Payment Receipt
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
