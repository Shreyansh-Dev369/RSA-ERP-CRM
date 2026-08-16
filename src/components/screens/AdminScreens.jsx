import React, { useState } from 'react';
import { Shield, Sparkles, Users, DollarSign, Calendar, BarChart3, UserCheck, Search, Filter, Plus, ArrowUpRight, Download, CheckCircle2, AlertCircle, Clock, FileText, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { KpiCard } from '../ui/KpiCard';
import { DataTable } from '../ui/DataTable';
import { LineChart, BarChart, DonutChart } from '../ui/Charts';
import { TimetableGrid } from '../ui/TimetableGrid';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';

/**
 * 6. Admin Dashboard Screen
 */
export const AdminDashboardScreen = () => {
  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900">Flight Operations Command Deck</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Real-time academy overview across enrollment, flight simulator hours, and Gold revenue.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" icon={Download}>Export Ops Brief</Button>
          <Button variant="primary" size="sm" icon={Plus}>Add New Cadet</Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Active Cadets"
          targetValue={1420}
          trend="+12.4%"
          trendUp={true}
          module="student"
          icon={Users}
          suffix="cadets"
        />
        <KpiCard
          title="Sim & Flight Hours"
          targetValue={4850}
          trend="+8.1%"
          trendUp={true}
          module="teacher"
          icon={Calendar}
          suffix="hrs"
        />
        <KpiCard
          title="Gold Fee Revenue"
          targetValue={142800}
          prefix="$"
          trend="+18.6%"
          trendUp={true}
          module="accounts" // GOLD accent
          icon={DollarSign}
        />
        <KpiCard
          title="CRM Lead Conversion"
          targetValue={68}
          suffix="%"
          trend="+4.2%"
          trendUp={true}
          module="crm"
          icon={Sparkles}
        />
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card variant="flat" className="p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold font-display text-ink-900">Cadet Intake vs Gold Revenue Trend</h3>
              <p className="text-xs text-ink-500 font-mono">6-Month Trajectory</p>
            </div>
            <Badge module="accounts">REVENUE GOLD</Badge>
          </div>
          <LineChart />
        </Card>

        <Card variant="flat" className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold font-display text-ink-900">Course Distribution</h3>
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
            <h3 className="text-lg font-bold font-display text-ink-900">Recent Cadet Registrations</h3>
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
              { id: 'RSA-2026-004', name: 'Amara Patel', course: 'Flight Ops Dispatch', date: '2026-08-16', status: 'Active' },
            ]}
          />
        </div>

        <Card variant="flat" className="p-5 space-y-4">
          <h3 className="text-base font-bold font-display text-ink-900">Live Mission Logs</h3>
          <div className="space-y-3">
            {[
              { time: '12:45 PM', text: 'Sim ALSIM-250 session cleared for Capt. R. Sharma', module: 'teacher' },
              { time: '11:30 AM', text: 'Gold Fee payment $4,500 reconciled for Cadet #089', module: 'accounts' },
              { time: '10:15 AM', text: 'New CRM Enquiry from Skyways Aviation', module: 'crm' },
              { time: '09:00 AM', text: 'Bio-metric attendance synced (98.4% present)', module: 'attendance' },
            ].map((log, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-paper-tint border border-ink-900/5 flex items-start gap-2.5">
                <span className="text-[10px] font-mono text-ink-500 mt-0.5 whitespace-nowrap">{log.time}</span>
                <p className="text-xs text-ink-800 font-sans leading-snug">{log.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

/**
 * 7. Admin - Lead Pipeline (Kanban Board, accent = --crm pink)
 */
export const LeadPipelineScreen = () => {
  const [columns, setColumns] = useState([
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
      id: 'contacted',
      title: 'Counseling Scheduled',
      count: 8,
      items: [
        { id: 'L-103', name: 'David Kim', course: 'Aero Avionics', phone: '+1 555-0188', val: '$8,900' },
      ]
    },
    {
      id: 'assessment',
      title: 'Medical / Sim Test',
      count: 5,
      items: [
        { id: 'L-104', name: 'Sarah Jenkins', course: 'Commercial Pilot', phone: '+1 555-0122', val: '$18,000' },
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="crm" size="sm">CRM ENGINE</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900">Cadet Lead Pipeline</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Kanban conversion tracking for prospective flight cadets.</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} accentColor="#FF4D8D">Add New Lead</Button>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => (
          <div key={col.id} className="bg-paper-tint p-4 rounded-2xl border border-ink-900/10 flex flex-col gap-3 min-h-[500px]">
            <div className="flex items-center justify-between pb-2 border-b border-ink-900/10">
              <span className="text-xs font-bold font-display text-ink-900">{col.title}</span>
              <span className="px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 font-mono text-xs font-bold">
                {col.count}
              </span>
            </div>

            <div className="space-y-3 flex-1">
              {col.items.map((item) => (
                <Card key={item.id} variant="flat" moduleAccent="crm" className="p-4 space-y-2 cursor-grab active:cursor-grabbing">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-ink-500">{item.id}</span>
                    <span className="text-xs font-mono font-bold text-module-accounts">{item.val}</span>
                  </div>
                  <h4 className="text-sm font-bold text-ink-900">{item.name}</h4>
                  <div className="text-xs text-ink-500 font-sans">{item.course}</div>
                  <div className="pt-2 border-t border-ink-900/5 flex items-center justify-between text-[11px] font-mono text-ink-400">
                    <span>{item.phone}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-pink-500" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 8. Admin - Student Directory + Student Detail Modal
 */
export const StudentDirectoryScreen = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [detailTab, setDetailTab] = useState('profile');

  const students = [
    { id: 'RSA-CPL-089', name: 'Ethan Hunt', course: 'Commercial Pilot License', batch: '2026-Alpha', phone: '+1 555-0199', status: 'Active', hours: '148.5 hrs', feesPaid: '$18,500' },
    { id: 'RSA-CAB-012', name: 'Sophia Chen', course: 'Cabin Crew Safety', batch: '2026-Bravo', phone: '+1 555-0144', status: 'Active', hours: '45.0 hrs', feesPaid: '$4,200' },
    { id: 'RSA-ENG-044', name: 'Marcus Vance', course: 'Aero Avionics', batch: '2026-Alpha', phone: '+1 555-0188', status: 'Pending', hours: '12.0 hrs', feesPaid: '$2,800' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900">Student Directory</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Comprehensive cadet records, flight logbooks, and fee status.</p>
        </div>
        <div className="flex items-center gap-2">
          <Input placeholder="Search cadet name or ID..." isDark={false} className="w-64" />
          <Button variant="primary" size="sm" icon={Plus}>Add Student</Button>
        </div>
      </div>

      <DataTable
        columns={[
          { key: 'id', header: 'Cadet ID', isMono: true, sortable: true },
          { key: 'name', header: 'Cadet Name', sortable: true },
          { key: 'course', header: 'Course' },
          { key: 'batch', header: 'Batch', isMono: true },
          { key: 'hours', header: 'Flight Hours', isMono: true },
          { key: 'feesPaid', header: 'Gold Fees Paid', isMono: true, render: (val) => <span className="font-mono text-module-accounts font-bold">{val}</span> },
          { key: 'status', header: 'Status', render: (val) => <Badge module={val === 'Active' ? 'attendance' : 'tasks'}>{val}</Badge> }
        ]}
        data={students}
        onRowClick={(student) => setSelectedStudent(student)}
      />

      {/* Student Detail Modal */}
      {selectedStudent && (
        <Modal
          isOpen={!!selectedStudent}
          onClose={() => setSelectedStudent(null)}
          title={`Cadet File: ${selectedStudent.name}`}
          subtitle={`ID: ${selectedStudent.id} | ${selectedStudent.course}`}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-4">
            {/* Modal Tabs */}
            <div className="flex border-b border-ink-900/10 gap-4 text-xs font-mono">
              {['profile', 'attendance', 'fees', 'documents'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDetailTab(tab)}
                  className={`pb-2 uppercase font-bold transition-colors border-b-2 ${
                    detailTab === tab ? 'border-teal-500 text-teal-700' : 'border-transparent text-ink-500 hover:text-ink-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {detailTab === 'profile' && (
              <div className="grid grid-cols-2 gap-4 text-sm font-sans">
                <div className="space-y-1">
                  <span className="text-xs text-ink-500 font-mono uppercase block">Phone Contact</span>
                  <span className="font-medium text-ink-900">{selectedStudent.phone}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-ink-500 font-mono uppercase block">Batch Roster</span>
                  <span className="font-medium text-ink-900">{selectedStudent.batch}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-ink-500 font-mono uppercase block">Verified Logbook</span>
                  <span className="font-mono font-bold text-teal-700">{selectedStudent.hours}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-ink-500 font-mono uppercase block">Fee Ledger</span>
                  <span className="font-mono font-bold text-module-accounts">{selectedStudent.feesPaid}</span>
                </div>
              </div>
            )}

            {detailTab === 'attendance' && (
              <div className="p-4 rounded-xl bg-paper-tint border border-ink-900/5 text-xs font-mono space-y-2">
                <div className="flex justify-between"><span>Simulator Attendance Rate:</span><span className="text-teal-700 font-bold">96.8%</span></div>
                <div className="flex justify-between"><span>Ground Class Attendance:</span><span className="text-teal-700 font-bold">94.2%</span></div>
                <div className="flex justify-between"><span>Total Absence Days:</span><span className="text-module-alert font-bold">2 days</span></div>
              </div>
            )}

            {detailTab === 'fees' && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono space-y-2">
                <div className="flex justify-between text-amber-900 font-bold"><span>Total Course Fee:</span><span>$24,000.00</span></div>
                <div className="flex justify-between text-teal-700 font-bold"><span>Amount Paid (Gold):</span><span>$18,500.00</span></div>
                <div className="flex justify-between text-module-alert font-bold"><span>Outstanding Balance:</span><span>$5,500.00</span></div>
              </div>
            )}

            {detailTab === 'documents' && (
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg border border-ink-900/10 flex justify-between items-center">
                  <span>Class 1 Medical Certificate.pdf</span>
                  <Badge module="attendance">VERIFIED</Badge>
                </div>
                <div className="p-2.5 rounded-lg border border-ink-900/10 flex justify-between items-center">
                  <span>Radio Telephony License.pdf</span>
                  <Badge module="attendance">VERIFIED</Badge>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};

/**
 * 9. Admin - Fee Management (Gold accents #D4A017)
 */
export const FeeManagementScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="accounts" size="sm">GOLD FINANCE ENGINE</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900">Fee & Payment Reconciliation</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Gold monetary figures, automated invoice generation, and outstanding audit reports.</p>
        </div>
        <Button variant="gold" size="sm" icon={Plus}>Generate Invoice</Button>
      </div>

      {/* Gold KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard title="Total Collections" targetValue={142800} prefix="$" module="accounts" icon={DollarSign} trend="+18.2%" trendUp={true} />
        <KpiCard title="Pending Installments" targetValue={28400} prefix="$" module="tasks" icon={Clock} trend="-4.1%" trendUp={true} />
        <KpiCard title="Overdue Defaulters" targetValue={8200} prefix="$" module="alert" icon={AlertCircle} trend="+1.2%" trendUp={false} />
      </div>

      {/* Reconciliation Table */}
      <DataTable
        columns={[
          { key: 'inv', header: 'Invoice #', isMono: true },
          { key: 'cadet', header: 'Cadet Name' },
          { key: 'amount', header: 'Gold Amount', isMono: true, render: (val) => <span className="font-mono font-bold text-module-accounts">{val}</span> },
          { key: 'date', header: 'Payment Date', isMono: true },
          { key: 'method', header: 'Method' },
          { key: 'status', header: 'Reconciliation', render: (val) => <Badge module={val === 'Cleared' ? 'accounts' : 'alert'}>{val}</Badge> }
        ]}
        data={[
          { inv: 'INV-2026-88', cadet: 'Ethan Hunt', amount: '$4,500.00', date: '2026-08-16', method: 'Bank Transfer', status: 'Cleared' },
          { inv: 'INV-2026-89', cadet: 'Sophia Chen', amount: '$2,100.00', date: '2026-08-15', method: 'Credit Card', status: 'Cleared' },
          { inv: 'INV-2026-90', cadet: 'Marcus Vance', amount: '$1,800.00', date: '2026-08-10', method: 'Wire', status: 'Overdue' },
        ]}
      />
    </div>
  );
};

/**
 * 10. Course, Batch & Timetable Grid Screen
 */
export const CourseBatchScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900">Course & Timetable Grid</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Flight simulator bookings, hangar theory classes, and instructor rosters.</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus}>Schedule Class / Sim</Button>
      </div>

      <TimetableGrid />
    </div>
  );
};

/**
 * 11. Reports & Analytics Screen
 */
export const ReportsAnalyticsScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900">Academy Performance Analytics</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Deep chart analytics across CRM conversion, instructor ratings, and fee velocity.</p>
        </div>
        <Button variant="secondary" size="sm" icon={Download}>Download Full PDF Report</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="flat" className="p-5 space-y-4">
          <h3 className="text-base font-bold font-display text-ink-900">Flight Hours per Batch</h3>
          <BarChart />
        </Card>
        <Card variant="flat" className="p-5 space-y-4">
          <h3 className="text-base font-bold font-display text-ink-900">Fee Reconciliation Distribution</h3>
          <DonutChart />
        </Card>
      </div>
    </div>
  );
};

/**
 * 12. HRMS Home & Payroll Screen
 */
export const HrmsScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="hrms" size="sm">HRMS ENGINE</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900">HRMS & Staff Payroll</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Flight instructor directory, monthly payroll runs, and leave approvals.</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} accentColor="#A855F7">Run Monthly Payroll</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard title="Total Staff / Pilots" targetValue={64} module="hrms" icon={Users} />
        <KpiCard title="Monthly Payroll Run" targetValue={184000} prefix="$" module="accounts" icon={DollarSign} />
        <KpiCard title="Leave Requests" targetValue={4} module="tasks" icon={Clock} />
      </div>

      <DataTable
        columns={[
          { key: 'empId', header: 'Emp ID', isMono: true },
          { key: 'name', header: 'Staff Name' },
          { key: 'role', header: 'Designation' },
          { key: 'salary', header: 'Monthly Salary', isMono: true, render: (val) => <span className="font-mono text-module-accounts font-bold">{val}</span> },
          { key: 'status', header: 'Status', render: (val) => <Badge module="hrms">{val}</Badge> }
        ]}
        data={[
          { empId: 'EMP-001', name: 'Capt. Ryan Sharma', role: 'Chief Flight Instructor', salary: '$8,500', status: 'Active' },
          { empId: 'EMP-002', name: 'Cmdr. Alan Paul', role: 'Avionics Lecturer', salary: '$6,200', status: 'Active' },
          { empId: 'EMP-003', name: 'Inst. Meera Patel', role: 'Cabin Safety Instructor', salary: '$5,000', status: 'On Leave' },
        ]}
      />
    </div>
  );
};
