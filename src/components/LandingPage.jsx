import React from 'react';
import { Compass, Shield, UserCheck, GraduationCap, DollarSign, Calendar, Sparkles, ArrowRight, Play, CheckCircle2, Layers } from 'lucide-react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';

export const LandingPage = ({ onNavigateToAuth, onReplayPreloader, onOpenApp }) => {
  const modules = [
    {
      title: "Admin & Command Deck",
      module: "admin",
      accent: "#149C90",
      icon: Shield,
      description: "Full operational visibility over flight academies, aircraft fleet, simulators, and staff."
    },
    {
      title: "Lead Pipeline CRM",
      module: "crm",
      accent: "#FF4D8D",
      icon: Sparkles,
      description: "Kanban-based enquiry tracking from first lead touchpoint to flight assessment booking."
    },
    {
      title: "Accounts & Financials",
      module: "accounts",
      accent: "#D4A017",
      icon: DollarSign,
      description: "Gold financial engine for flight hour billing, installment reconciliations, and automated receipts."
    },
    {
      title: "Flight Instructor Portal",
      module: "teacher",
      accent: "#7C5CFC",
      icon: UserCheck,
      description: "Fast mobile/tablet bulk classroom attendance, simulator grading, and flight logbook sign-offs."
    },
    {
      title: "Cadet Student Hub",
      module: "student",
      accent: "#FF9F43",
      icon: GraduationCap,
      description: "Digital Student ID flex screen, flight schedule timetable, fee balance, and digital certificates."
    },
    {
      title: "Timetable & Sim Scheduling",
      module: "attendance",
      accent: "#06AED4",
      icon: Calendar,
      description: "Real-time timetable conflict management across ALS250 flight simulators and ground theory rooms."
    }
  ];

  return (
    <div className="min-h-screen bg-ink-950 text-white font-inter selection:bg-teal-500 selection:text-white relative overflow-hidden">
      
      {/* Top Navbar */}
      <nav className="w-full border-b border-white/10 glass-panel sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400">
            <Compass className="w-6 h-6 stroke-[2]" />
          </div>
          <div>
            <h1 className="text-base font-bold font-display text-white tracking-tight">RIGHT SOURCE AVIATION</h1>
            <p className="text-[10px] font-mono text-teal-400 tracking-widest uppercase">OPERATING SYSTEM</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onReplayPreloader} className="text-white hover:bg-white/10">
            <Play className="w-4 h-4 text-teal-400" />
            <span className="hidden sm:inline">Replay Preloader</span>
          </Button>

          <Button variant="secondary" size="sm" onClick={onNavigateToAuth}>
            Sign In
          </Button>

          <Button variant="primary" size="sm" onClick={() => onOpenApp('admin')}>
            Launch Workspace
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-24 max-w-6xl mx-auto text-center flex flex-col items-center justify-center">
        {/* Glowing Radar Backdrop Motif */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-teal-500/10 pointer-events-none flex items-center justify-center">
          <div className="w-64 h-64 rounded-full border border-teal-400/20 animate-ping opacity-30" />
          <div className="absolute w-[450px] h-[450px] rounded-full blur-3xl bg-teal-500/10 -z-10" />
        </div>

        <Badge module="admin" size="md" className="mb-6">
          MISSION CONTROL FOR AVIATION ACADEMIES
        </Badge>

        <h1 className="text-4xl md:text-6xl font-extrabold font-display tracking-tight text-white max-w-4xl leading-tight">
          Precision Aviation ERP & CRM for Modern Flight Academies
        </h1>

        <p className="mt-6 text-base md:text-lg text-ink-300 max-w-2xl font-sans leading-relaxed">
          From cadet enquiry lead scoring to ALSIM simulator logs, Gold fee reconciliation, and digital pilot IDs — one unified operating system.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" onClick={onNavigateToAuth} icon={ArrowRight}>
            Access Auth Command Deck
          </Button>
          <Button variant="secondary" size="lg" onClick={() => onOpenApp('admin')} icon={Layers}>
            Explore In-App Workspace
          </Button>
        </div>

        {/* Feature Stat Highlights */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          {[
            { label: "Active Cadets", val: "1,420+", module: "student" },
            { label: "Flight Sim Hours", val: "48,500 hrs", module: "teacher" },
            { label: "Fee Reconciliation", val: "$14.8M Gold", module: "accounts" },
            { label: "System Uptime", val: "99.98%", module: "attendance" },
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-4 rounded-2xl border border-white/10 text-center">
              <span className="text-xs font-mono text-ink-300 block mb-1">{stat.label}</span>
              <span className="text-xl font-bold font-mono text-white">{stat.val}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Module Highlight Cards Section */}
      <section className="px-6 py-16 bg-ink-900/60 border-t border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-white">Integrated Academy Engines</h2>
            <p className="text-xs font-mono text-teal-400 uppercase tracking-widest mt-2">
              EVERY ENGINE OWNS ITS ACCENT PALETTE — STRICT ZERO GREEN ARCHITECTURE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((m, idx) => {
              const IconComp = m.icon;
              return (
                <Card
                  key={idx}
                  variant="glass-dark"
                  moduleAccent={m.module}
                  className="p-6 hover:scale-[1.02] transition-transform"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${m.accent}20`, color: m.accent }}
                    >
                      <IconComp className="w-5 h-5 stroke-[2]" />
                    </div>
                    <Badge module={m.module} size="sm">{m.module}</Badge>
                  </div>

                  <h3 className="text-lg font-bold font-display text-white mb-2">{m.title}</h3>
                  <p className="text-xs text-ink-300 font-sans leading-relaxed">{m.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/10 text-center text-xs font-mono text-ink-500">
        RIGHT SOURCE AVIATION ACADEMY OS © 2026 — MISSION CONTROL DESIGN SYSTEM
      </footer>
    </div>
  );
};
