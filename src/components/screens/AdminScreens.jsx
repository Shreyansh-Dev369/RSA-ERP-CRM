import React, { useState } from 'react';
import { Shield, Sparkles, Users, DollarSign, Calendar, Plus, Download, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { KpiCard } from '../ui/KpiCard';
import { DataTable } from '../ui/DataTable';
import { LineChart, BarChart, DonutChart } from '../ui/Charts';
import { TimetableGrid } from '../ui/TimetableGrid';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { TiltCard, SuccessBurst } from '../../lib/motion';
import { sound } from '../../lib/sound';

/**
 * 6. Admin Dashboard Screen
 */
export const AdminDashboardScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Flight Operations Command Deck</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Real-time academy overview across enrollment, flight simulator hours, and Gold revenue.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" icon={Download}>Export Ops Brief</Button>
          <Button variant="primary" size="sm" icon={Plus}>Add New Cadet</Button>
        </div>
      </div>

      {/* KPI Grid with TiltCard Effects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <TiltCard maxTilt={5}>
          <KpiCard title="Total Active Cadets" targetValue={1420} trend="+12.4%" trendUp={true} module="student" icon={Users} suffix="cadets" />
        </TiltCard>
        <TiltCard maxTilt={5}>
          <KpiCard title="Sim & Flight Hours" targetValue={4850} trend="+8.1%" trendUp={true} module="teacher" icon={Calendar} suffix="hrs" />
        </TiltCard>
        <TiltCard maxTilt={5}>
          <KpiCard title="Gold Fee Revenue" targetValue={142800} prefix="$" trend="+18.6%" trendUp={true} module="accounts" icon={DollarSign} />
        </TiltCard>
        <TiltCard maxTilt={5}>
          <KpiCard title="CRM Lead Conversion" targetValue={68} suffix="%" trend="+4.2%" trendUp={true} module="crm" icon={Sparkles} />
        </TiltCard>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card variant="flat" className="p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold font-display text-ink-900 dark:text-white">Cadet Intake vs Gold Revenue Trend</h3>
              <p className="text-xs text-ink-500 font-mono">6-Month Trajectory</p>
            </div>
            <Badge module="accounts">REVENUE GOLD</Badge>
          </div>
          <LineChart />
        </Card>

        <Card variant="flat" className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold font-display text-ink-900 dark:text-white">Course Distribution</h3>
              <p className="text-xs text-ink-500 font-mono">Current Batches</p>
            </div>
            <Badge module="crm">CRM ENGINE</Badge>
          </div>
          <DonutChart />
        </Card>
      </div>

      {/* Recent Activity Log & Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold font-display text-ink-900 dark:text-white">Recent Cadet Registrations</h3>
            <Badge module="admin">LIVE DIRECTORY</Badge>
          </div>
          <DataTable
            columns={[
              { key: 'id', header: 'Cadet ID', isMono: true, sortable: true },
              { key: 'name', header: 'Name' },
              { key: 'course', header: 'Course' },
              { key: 'date', header: 'Enrolled Date', isMono: true },
              { key: 'status', header: 'Status', render: (val) => <Badge module={val === 'Active' ? 'attendance' : 'alert'}>{val}</Badge> }
            ]}
            data={[
              { id: 'RSA-2026-001', name: 'Ethan Hunt', course: 'Commercial Pilot License', date: '2026-08-14', status: 'Active' },
              { id: 'RSA-2026-002', name: 'Sophia Chen', course: 'Cabin Crew Safety', date: '2026-08-15', status: 'Active' },
              { id: 'RSA-2026-003', name: 'Marcus Vance', course: 'Aero Engineering', date: '2026-08-15', status: 'Pending' },
            ]}
          />
        </div>

        <Card variant="flat" className="p-5 space-y-4">
          <h3 className="text-base font-bold font-display text-ink-900 dark:text-white">Live Mission Logs</h3>
          <div className="space-y-3">
            {[
              { time: '12:45 PM', text: 'Sim ALSIM-250 session cleared for Capt. R. Sharma', module: 'teacher' },
              { time: '11:30 AM', text: 'Gold Fee payment $4,500 reconciled for Cadet #089', module: 'accounts' },
              { time: '10:15 AM', text: 'New CRM Enquiry from Skyways Aviation', module: 'crm' },
            ].map((log, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-paper-tint dark:bg-white/5 border border-ink-900/5 dark:border-white/10 flex items-start gap-2.5">
                <span className="text-[10px] font-mono text-ink-500 mt-0.5 whitespace-nowrap">{log.time}</span>
                <p className="text-xs text-ink-800 dark:text-ink-300 font-sans leading-snug">{log.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

/**
 * 7. Admin - Lead Pipeline (Kanban Board with SuccessBurst milestone action)
 */
export const LeadPipelineScreen = () => {
  const [showBurst, setShowBurst] = useState(false);
  const [columns] = useState([
    {
      id: 'new',
      title: 'New Enquiries',
      count: 14,
      items: [
        { id: 'L-101', name: 'Julian Thorne', course: 'CPL Ground', phone: '+1 555-0192', val: '$12,500' },
        { id: 'L-102', name: 'Elena Rostova', course: 'Cabin Crew', phone: '+1 555-0144', val: '$4,200' },
      ]
    },
    {
      id: 'enrolled',
      title: 'Enrolled & Paid',
      count: 22,
      items: [
        { id: 'L-105', name: 'Carlos Mendez', course: 'CPL Multi-Engine', phone: '+1 555-0167', val: '$24,000' },
      ]
    }
  ]);

  const handleConvertLead = () => {
    sound.playChime();
    setShowBurst(true);
  };

  return (
    <div className="space-y-6 relative">
      <SuccessBurst active={showBurst} color="#FF4D8D" onComplete={() => setShowBurst(false)} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="crm" size="sm">CRM ENGINE</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Cadet Lead Pipeline</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Kanban conversion tracking for prospective flight cadets.</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} accentColor="#FF4D8D" onClick={handleConvertLead}>
          Add / Convert Lead
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {columns.map((col) => (
          <div key={col.id} className="bg-paper-tint dark:bg-ink-900/60 p-4 rounded-2xl border border-ink-900/10 dark:border-white/10 flex flex-col gap-3 min-h-[400px]">
            <div className="flex items-center justify-between pb-2 border-b border-ink-900/10 dark:border-white/10">
              <span className="text-xs font-bold font-display text-ink-900 dark:text-white">{col.title}</span>
              <span className="px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-500 font-mono text-xs font-bold">{col.count}</span>
            </div>

            <div className="space-y-3 flex-1">
              {col.items.map((item) => (
                <TiltCard key={item.id} maxTilt={4}>
                  <Card variant="flat" moduleAccent="crm" className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-ink-500">{item.id}</span>
                      <span className="text-xs font-mono font-bold text-module-accounts">{item.val}</span>
                    </div>
                    <h4 className="text-sm font-bold text-ink-900 dark:text-white">{item.name}</h4>
                    <div className="text-xs text-ink-500 font-sans">{item.course}</div>
                  </Card>
                </TiltCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 8. Admin - Student Directory
 */
export const StudentDirectoryScreen = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const students = [
    { id: 'RSA-CPL-089', name: 'Ethan Hunt', course: 'Commercial Pilot License', batch: '2026-Alpha', phone: '+1 555-0199', status: 'Active', hours: '148.5 hrs', feesPaid: '$18,500' },
    { id: 'RSA-CAB-012', name: 'Sophia Chen', course: 'Cabin Crew Safety', batch: '2026-Bravo', phone: '+1 555-0144', status: 'Active', hours: '45.0 hrs', feesPaid: '$4,200' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Student Directory</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Comprehensive cadet records, flight logbooks, and fee status.</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus}>Add Student</Button>
      </div>

      <DataTable
        columns={[
          { key: 'id', header: 'Cadet ID', isMono: true, sortable: true },
          { key: 'name', header: 'Cadet Name', sortable: true },
          { key: 'course', header: 'Course' },
          { key: 'hours', header: 'Flight Hours', isMono: true },
          { key: 'feesPaid', header: 'Gold Fees Paid', isMono: true, render: (val) => <span className="font-mono text-module-accounts font-bold">{val}</span> },
          { key: 'status', header: 'Status', render: (val) => <Badge module="attendance">{val}</Badge> }
        ]}
        data={students}
        onRowClick={(student) => setSelectedStudent(student)}
      />
    </div>
  );
};

/**
 * 9. Admin - Fee Management
 */
export const FeeManagementScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="accounts" size="sm">GOLD FINANCE ENGINE</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Fee & Payment Reconciliation</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Gold monetary figures, automated invoice generation, and outstanding audit reports.</p>
        </div>
        <Button variant="gold" size="sm" icon={Plus}>Generate Invoice</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TiltCard maxTilt={5}>
          <KpiCard title="Total Collections" targetValue={142800} prefix="$" module="accounts" icon={DollarSign} trend="+18.2%" trendUp={true} />
        </TiltCard>
      </div>
    </div>
  );
};

/**
 * 10. Course & Timetable Grid
 */
export const CourseBatchScreen = () => <TimetableGrid />;

/**
 * 11. Reports & Analytics
 */
export const ReportsAnalyticsScreen = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Academy Performance Analytics</h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card variant="flat" className="p-5 space-y-4"><BarChart /></Card>
      <Card variant="flat" className="p-5 space-y-4"><DonutChart /></Card>
    </div>
  </div>
);

/**
 * 12. HRMS & Staff Payroll
 */
export const HrmsScreen = () => (
  <div className="space-y-6">
    <div className="flex items-center gap-2">
      <Badge module="hrms" size="sm">HRMS ENGINE</Badge>
      <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">HRMS & Staff Payroll</h2>
    </div>
  </div>
);
