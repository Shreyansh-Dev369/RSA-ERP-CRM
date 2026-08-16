import React from 'react';
import { Award, DollarSign, Clock, CheckCircle2, QrCode } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { KpiCard } from '../ui/KpiCard';
import { TiltCard } from '../../lib/motion';

export const StudentDashboardScreen = ({ onViewIdCard }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="student" size="sm">CADET PORTAL</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Welcome, Cadet Ethan Hunt</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Commercial Pilot License (CPL) | Batch 2026-Alpha</p>
        </div>
        <Button variant="gold" size="sm" icon={Award} onClick={onViewIdCard}>
          Open Digital ID Pass
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TiltCard maxTilt={5}>
          <KpiCard title="Logbook Hours" targetValue={148.5} suffix="hrs" module="teacher" icon={Clock} />
        </TiltCard>
        <TiltCard maxTilt={5}>
          <KpiCard title="Attendance Rate" targetValue={96.8} suffix="%" module="attendance" icon={CheckCircle2} />
        </TiltCard>
        <TiltCard maxTilt={5}>
          <KpiCard title="Gold Fee Balance" targetValue={5500} prefix="$" module="accounts" icon={DollarSign} />
        </TiltCard>
      </div>
    </div>
  );
};

export const StudentFeeTimetableTicketsScreen = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Student Receipts & Tickets</h2>
    <Card variant="flat" className="p-5"><p className="text-xs text-ink-500 font-mono">Paid Receipts ledger synced with Gold finance engine.</p></Card>
  </div>
);
