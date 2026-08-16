import React from 'react';
import { GraduationCap, Award, Calendar, DollarSign, Clock, FileText, HelpCircle, CheckCircle2, QrCode } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { KpiCard } from '../ui/KpiCard';
import { DigitalIdCard } from '../Student/DigitalIdCard';

/**
 * 16. Student Dashboard Screen
 */
export const StudentDashboardScreen = ({ onViewIdCard }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="student" size="sm">CADET PORTAL</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900">Welcome, Cadet Ethan Hunt</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Commercial Pilot License (CPL) | Batch 2026-Alpha</p>
        </div>
        <Button variant="gold" size="sm" icon={Award} onClick={onViewIdCard}>
          Open Digital ID Card
        </Button>
      </div>

      {/* Student KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard title="Logbook Hours" targetValue={148.5} suffix="hrs" module="teacher" icon={Clock} />
        <KpiCard title="Attendance Rate" targetValue={96.8} suffix="%" module="attendance" icon={CheckCircle2} />
        <KpiCard title="Gold Fee Balance" targetValue={5500} prefix="$" module="accounts" icon={DollarSign} />
      </div>

      {/* Upcoming Flight Slots & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card variant="flat" className="p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-display text-ink-900">Upcoming Simulator & Theory Slots</h3>
            <Badge module="attendance">LIVE ROSTER</Badge>
          </div>
          <div className="space-y-3">
            {[
              { slot: 'Today, 02:00 PM', subject: 'ALSIM AL250 Flight Simulator', instructor: 'Capt. Ryan Sharma', room: 'Sim Bay 2', module: 'teacher' },
              { slot: 'Tomorrow, 09:00 AM', subject: 'Aviation Meteorology Ground Theory', instructor: 'Dr. V. Rao', room: 'Hangar B', module: 'erp' },
              { slot: 'Aug 18, 10:00 AM', subject: 'Night Flying Check-ride (Cessna 172)', instructor: 'Capt. S. Mehta', room: 'Airfield Runway 1', module: 'student' },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-paper-tint border border-ink-900/5 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-teal-700 block mb-0.5">{item.slot}</span>
                  <h4 className="text-sm font-bold text-ink-900">{item.subject}</h4>
                  <span className="text-xs font-mono text-ink-500">{item.instructor} • {item.room}</span>
                </div>
                <Badge module={item.module} size="sm">CONFIRMED</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Digital ID Quick Card Preview */}
        <Card variant="flat" moduleAccent="accounts" className="p-5 flex flex-col justify-between space-y-4 bg-ink-950 text-white">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono text-amber-400 uppercase">OFFICIAL CADET ID</span>
              <Badge module="accounts" size="sm">CPL VALID</Badge>
            </div>
            <h4 className="text-lg font-bold font-display text-white">Cadet Ethan Hunt</h4>
            <div className="text-xs font-mono text-amber-300">RSA-CPL-2026-089</div>
          </div>
          <div className="p-3 rounded-xl bg-white/10 flex items-center gap-3">
            <QrCode className="w-10 h-10 text-white" />
            <div className="text-[10px] font-mono text-ink-300">Airside Verification QR Code Active</div>
          </div>
          <Button variant="gold" size="sm" onClick={onViewIdCard} className="w-full">
            View Holographic Pass
          </Button>
        </Card>
      </div>
    </div>
  );
};

/**
 * 18. Student — Fee & Receipts, Timetable, Support Tickets Screen
 */
export const StudentFeeTimetableTicketsScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900">Student Receipts & Tickets</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Download Gold fee receipts and submit support tickets to ground ops.</p>
        </div>
        <Button variant="primary" size="sm" icon={HelpCircle}>New Ticket</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="flat" className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-display text-ink-900">Paid Receipts (Gold Engine)</h3>
            <Badge module="accounts">VERIFIED</Badge>
          </div>
          {[
            { rec: 'RCP-2026-104', date: '2026-08-01', amount: '$4,500.00', status: 'Paid' },
            { rec: 'RCP-2026-042', date: '2026-06-15', amount: '$8,000.00', status: 'Paid' },
          ].map((r, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-paper-tint border border-ink-900/5 flex items-center justify-between text-xs font-mono">
              <div>
                <span className="font-bold text-ink-900 block">{r.rec}</span>
                <span className="text-ink-500">{r.date}</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-module-accounts block">{r.amount}</span>
                <span className="text-teal-700 font-semibold">{r.status}</span>
              </div>
            </div>
          ))}
        </Card>

        <Card variant="flat" className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-display text-ink-900">Support Tickets</h3>
            <Badge module="student">DESK</Badge>
          </div>
          <div className="p-3 rounded-xl bg-paper-tint border border-ink-900/5 text-xs font-mono space-y-1">
            <div className="flex justify-between font-bold"><span>TCK-901: Sim Slot Reschedule Request</span><Badge module="tasks" size="sm">IN REVIEW</Badge></div>
            <p className="text-ink-500 font-sans text-xs">Submitted on Aug 14 regarding Cessna simulator calibration.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};
