import React, { useState } from 'react';
import { Shield, Sparkles, UserCheck, GraduationCap, DollarSign, Calendar, Volume2, Sparkle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { KpiCard } from '../ui/KpiCard';
import { DataTable } from '../ui/DataTable';
import { LineChart, DonutChart } from '../ui/Charts';
import { RsaLogoFull, RsaLogoMark, RsaPlaneSpinner } from '../ui/RsaLogo';
import { ThemeToggle } from '../../lib/theme';
import { TiltCard, ScrollReveal, SuccessBurst, useMagneticHover } from '../../lib/motion';
import { sound } from '../../lib/sound';

export const ComponentLibrary = () => {
  const [pwdValue, setPwdValue] = useState('Aviation@2026');
  const [inputValue, setInputValue] = useState('Ethan Hunt');
  const [showBurst, setShowBurst] = useState(false);

  const { ref: magRef, style: magStyle } = useMagneticHover(0.3);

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

  const handleTestBurst = () => {
    sound.playChime();
    setShowBurst(true);
  };

  return (
    <div className="space-y-10 pb-16 relative">
      <SuccessBurst active={showBurst} color="#D4A017" onComplete={() => setShowBurst(false)} />

      {/* Header & Live Theme Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-ink-900/10 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="admin" size="sm">SYSTEM QA SHOWCASE</Badge>
            <h2 className="text-3xl font-extrabold font-display text-ink-900 dark:text-white">Component & Motion Inventory (§7.5)</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-1">
            Live interactive documentation for tokens, RSA brand vectors, dual-theme states, motion primitives, and procedural sound.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-paper-tint dark:bg-white/5 p-2 rounded-2xl border border-ink-900/10 dark:border-white/10">
          <span className="text-xs font-mono text-ink-500">TOGGLE THEME:</span>
          <ThemeToggle />
        </div>
      </div>

      {/* 1. Brand Mark Integration (§1) */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900 dark:text-white">1. Vectorized RSA Pilot Wings Branding</h3>
        <div className="flat-card p-6 flex flex-wrap items-center justify-around gap-6">
          <RsaLogoFull height={52} />
          <RsaLogoMark height={38} />
          <div className="flex items-center gap-2">
            <RsaPlaneSpinner size={24} />
            <span className="text-xs font-mono text-teal-700 dark:text-teal-400">Aerodynamic Plane Spinner</span>
          </div>
        </div>
      </section>

      {/* 2. Motion & Sound Primitives (§3) */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900 dark:text-white">2. Purposeful Motion & Web Audio Primitives</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TiltCard maxTilt={8}>
            <Card variant="flat" moduleAccent="admin" className="p-5 space-y-2">
              <Badge module="admin">3.3 TiltCard</Badge>
              <h4 className="text-sm font-bold text-ink-900 dark:text-white">3D Perspective Tilt</h4>
              <p className="text-xs text-ink-500 font-sans">Hover to test 3D rotation and specular glare overlay.</p>
            </Card>
          </TiltCard>

          <Card variant="flat" moduleAccent="crm" className="p-5 space-y-3">
            <Badge module="crm">3.1 MagneticHover & Sound</Badge>
            <button
              ref={magRef}
              style={magStyle}
              onClick={handleTestBurst}
              className="px-4 py-2.5 rounded-xl bg-pink-500 text-white font-mono text-xs font-bold shadow-lg shadow-pink-500/20"
            >
              Test Magnet & Chime
            </button>
          </Card>

          <Card variant="flat" moduleAccent="accounts" className="p-5 space-y-3">
            <Badge module="accounts">3.5 Conic Border</Badge>
            <div className="animated-gradient-border p-3 text-center">
              <span className="text-xs font-mono font-bold text-ink-900 dark:text-white">Rotating Conic CTA</span>
            </div>
          </Card>
        </div>
      </section>

      {/* 3. Color System Tokens */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900 dark:text-white">3. Color Palette & Module Tokens (Zero Green)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {modulesList.map((m) => (
            <div key={m.code} className="p-3 rounded-2xl flat-card flex flex-col gap-1.5">
              <div className="w-full h-8 rounded-xl" style={{ backgroundColor: m.color }} />
              <span className="text-xs font-bold font-display text-ink-900 dark:text-white">{m.name}</span>
              <span className="text-[10px] font-mono text-ink-500">{m.color}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Button Variants */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900 dark:text-white">4. Button Suite</h3>
        <div className="flat-card p-5 flex flex-wrap gap-4 items-center">
          <Button variant="primary">Primary Teal</Button>
          <Button variant="secondary">Secondary Dark</Button>
          <Button variant="gold">Gold Accounts</Button>
          <Button variant="destructive">Alert Red</Button>
          <Button variant="primary" isLoading>Loading Plane</Button>
        </div>
      </section>

      {/* 5. Inputs & Password Strength Meter */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold font-display text-ink-900 dark:text-white">5. Floating Label Inputs & Password Meter</h3>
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
        <h3 className="text-lg font-bold font-display text-ink-900 dark:text-white">6. KPI Cards</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TiltCard maxTilt={5}><KpiCard title="Active Cadets" targetValue={1420} suffix="cadets" module="student" icon={GraduationCap} /></TiltCard>
          <TiltCard maxTilt={5}><KpiCard title="Flight Hours" targetValue={4850} suffix="hrs" module="teacher" icon={Calendar} /></TiltCard>
          <TiltCard maxTilt={5}><KpiCard title="Gold Revenue" targetValue={142800} prefix="$" module="accounts" icon={DollarSign} /></TiltCard>
        </div>
      </section>
    </div>
  );
};
