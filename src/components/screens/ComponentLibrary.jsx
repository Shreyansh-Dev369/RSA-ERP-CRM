import React, { useState } from 'react';
import { Shield, Sparkles, UserCheck, GraduationCap, DollarSign, Calendar, Compass, Layers, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { KpiCard } from '../ui/KpiCard';
import { DataTable } from '../ui/DataTable';
import { LineChart, BarChart, DonutChart } from '../ui/Charts';
import { FileUpload } from '../ui/FileUpload';
import { TimetableGrid } from '../ui/TimetableGrid';

export const ComponentLibrary = () => {
  const [pwdValue, setPwdValue] = useState('Aviation@2026');
  const [inputValue, setInputValue] = useState('Ethan Hunt');

  const modulesList = [
    { name: 'Admin', code: 'admin', color: '#149C90' },
    { name: 'Teacher', code: 'teacher', color: '#7C5CFC' },
    { name: 'Cadet', code: 'student', color: '#FF9F43' },
    { name: 'CRM', code: 'crm', color: '#FF4D8D' },
    { name: 'ERP', code: 'erp', color: '#3E7BFA' },
    { name: 'HRMS', code: 'hrms', color: '#A855F7' },
    { name: 'Accounts (GOLD)', code: 'accounts', color: '#D4A017' },
    { name: 'Tasks', code: 'tasks', color: '#F5A524' },
    { name: 'Attendance', code: 'attendance', color: '#06AED4' },
    { name: 'Alert', code: 'alert', color: '#F0475C' },
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2">
          <Badge module="admin" size="sm">DESIGN SYSTEM & TOKENS</Badge>
          <h2 className="text-3xl font-extrabold font-display text-ink-900">Component Inventory (§7 Showcase)</h2>
        </div>
        <p className="text-xs text-ink-500 font-sans mt-1">
          Interactive showcase of all design tokens, surfaces, buttons, input controls, badges, charts, and table states.
        </p>
      </div>

      {/* 1. Color Palette Tokens */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">1. Color System & Module Accents (Zero Green)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {modulesList.map((m) => (
            <div key={m.code} className="p-3 rounded-2xl border border-ink-900/10 flat-card flex flex-col gap-1.5">
              <div className="w-full h-8 rounded-xl" style={{ backgroundColor: m.color }} />
              <span className="text-xs font-bold font-display text-ink-900">{m.name}</span>
              <span className="text-[10px] font-mono text-ink-500">{m.color}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography Specs */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">2. Typography Suite</h3>
        <div className="flat-card p-5 space-y-4">
          <div>
            <span className="text-xs font-mono text-ink-500 uppercase block">Headings: Sora (700 / 800)</span>
            <h1 className="text-3xl font-extrabold font-display text-ink-900">Mission Control Center (H1 Sora 800)</h1>
          </div>
          <div>
            <span className="text-xs font-mono text-ink-500 uppercase block">Body UI: Inter (400 / 500 / 600)</span>
            <p className="text-sm font-inter text-ink-700">Flight academy operations, cadet roster management, and simulator schedules.</p>
          </div>
          <div>
            <span className="text-xs font-mono text-ink-500 uppercase block">Data & Numerals: IBM Plex Mono (500 / 600)</span>
            <div className="text-lg font-mono font-bold text-teal-700">KPI: $142,800.00 • HDG 270° • 148.5 HRS</div>
          </div>
        </div>
      </section>

      {/* 3. Buttons Showcase */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">3. Button Variants</h3>
        <div className="flat-card p-5 flex flex-wrap gap-4 items-center">
          <Button variant="primary">Primary Teal</Button>
          <Button variant="secondary">Secondary Dark</Button>
          <Button variant="gold">Gold Accounts</Button>
          <Button variant="destructive">Alert Red</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="primary" isLoading>Loading State</Button>
        </div>
      </section>

      {/* 4. Badges & Status Pills */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">4. Status Pills (No Green)</h3>
        <div className="flat-card p-5 flex flex-wrap gap-3">
          {modulesList.map((m) => (
            <Badge key={m.code} module={m.code}>{m.name}</Badge>
          ))}
        </div>
      </section>

      {/* 5. Inputs & Password Strength Meter */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">5. Input Controls & Password Meter</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card variant="flat" className="p-5">
            <Input label="Cadet Full Name" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
          </Card>
          <Card variant="flat" className="p-5">
            <Input label="Flight Deck Password" type="password" value={pwdValue} onChange={(e) => setPwdValue(e.target.value)} showPasswordStrength />
          </Card>
        </div>
      </section>

      {/* 6. KPI Cards */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">6. KPI Cards with Count-Up & Sparklines</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <KpiCard title="Active Cadets" targetValue={1420} suffix="cadets" module="student" icon={GraduationCap} />
          <KpiCard title="Flight Hours" targetValue={4850} suffix="hrs" module="teacher" icon={Calendar} />
          <KpiCard title="Gold Revenue" targetValue={142800} prefix="$" module="accounts" icon={DollarSign} />
        </div>
      </section>

      {/* 7. Charts */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">7. Custom Charts (No Green)</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card variant="flat" className="p-5 lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold font-display text-ink-900">Line Series Chart</h4>
            <LineChart />
          </Card>
          <Card variant="flat" className="p-5 space-y-4">
            <h4 className="text-sm font-bold font-display text-ink-900">Donut Distribution</h4>
            <DonutChart />
          </Card>
        </div>
      </section>

      {/* 8. Data Tables */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900">8. Data Table with Shimmer & Pagination</h3>
        <DataTable
          columns={[
            { key: 'id', header: 'Cadet ID', isMono: true },
            { key: 'name', header: 'Cadet Name' },
            { key: 'course', header: 'Course' },
            { key: 'status', header: 'Status', render: (v) => <Badge module="attendance">{v}</Badge> }
          ]}
          data={[
            { id: 'RSA-001', name: 'Ethan Hunt', course: 'Commercial Pilot License', status: 'Active' },
            { id: 'RSA-002', name: 'Sophia Chen', course: 'Cabin Crew Safety', status: 'Active' },
          ]}
        />
      </section>
    </div>
  );
};
