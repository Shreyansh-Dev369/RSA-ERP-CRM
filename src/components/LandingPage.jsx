import React from 'react';
import { Shield, UserCheck, GraduationCap, DollarSign, Calendar, Sparkles, ArrowRight, Play, Layers } from 'lucide-react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';
import { RsaLogoFull } from './ui/RsaLogo';
import { ThemeToggle } from '../lib/theme';
import { ScrollReveal, TiltCard, CursorSpotlight } from '../lib/motion';

export const LandingPage = ({ onNavigateToAuth, onReplayPreloader, onOpenApp }) => {
  const modules = [
    {
      title: "Admin Command Deck",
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
      title: "Instructor Portal",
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
      {/* Subtle Cursor Spotlight Backdrop */}
      <CursorSpotlight color="rgba(20, 156, 144, 0.2)" size={240} />

      {/* Top Navbar */}
      <nav className="w-full border-b border-white/10 glass-panel sticky top-0 z-40 px-6 py-3 flex items-center justify-between">
        <RsaLogoFull height={42} />

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Button variant="ghost" size="sm" onClick={onReplayPreloader} className="text-white hover:bg-white/10">
            <Play className="w-4 h-4 text-teal-400" />
            <span className="hidden sm:inline">Preloader</span>
          </Button>

          <Button variant="secondary" size="sm" onClick={onNavigateToAuth}>
            Sign In
          </Button>

          <div className="animated-gradient-border p-[2px]">
            <Button variant="primary" size="sm" onClick={() => onOpenApp('admin')} className="!rounded-[0.8rem]">
              Launch Workspace
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-24 max-w-6xl mx-auto text-center flex flex-col items-center justify-center">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-teal-500/10 pointer-events-none flex items-center justify-center">
          <div className="w-64 h-64 rounded-full border border-teal-400/20 animate-ping opacity-30" />
        </div>

        <ScrollReveal delay={100}>
          <Badge module="admin" size="md" className="mb-6">
            MISSION CONTROL FOR AVIATION ACADEMIES
          </Badge>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <h1 className="text-4xl md:text-6xl font-extrabold font-display tracking-tight text-white max-w-4xl leading-tight">
            Precision Aviation ERP & CRM for Modern Flight Academies
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <p className="mt-6 text-base md:text-lg text-ink-300 max-w-2xl font-sans leading-relaxed">
            From cadet enquiry lead scoring to ALSIM simulator logs, Gold fee reconciliation, and digital pilot IDs — one unified operating system.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={400} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" onClick={onNavigateToAuth} icon={ArrowRight}>
            Access Auth Command Deck
          </Button>
          <Button variant="secondary" size="lg" onClick={() => onOpenApp('admin')} icon={Layers}>
            Explore Workspace
          </Button>
        </ScrollReveal>

        {/* Feature Stat Highlights */}
        <ScrollReveal delay={500} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          {[
            { label: "Active Cadets", val: "1,420+", module: "student" },
            { label: "Flight Sim Hours", val: "48,500 hrs", module: "teacher" },
            { label: "Fee Reconciliation", val: "$14.8M Gold", module: "accounts" },
            { label: "System Uptime", val: "99.98%", module: "attendance" },
          ].map((stat, i) => (
            <TiltCard key={i} className="glass-panel p-4 rounded-2xl border border-white/10 text-center">
              <span className="text-xs font-mono text-ink-300 block mb-1">{stat.label}</span>
              <span className="text-xl font-bold font-mono text-white">{stat.val}</span>
            </TiltCard>
          ))}
        </ScrollReveal>
      </section>

      {/* Module Highlight Cards Section (§7.3) */}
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
                <ScrollReveal key={idx} delay={idx * 80}>
                  <TiltCard maxTilt={5}>
                    <Card
                      variant="glass-dark"
                      moduleAccent={m.module}
                      className="p-6 h-full flex flex-col justify-between"
                    >
                      <div>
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
                      </div>
                    </Card>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/10 text-center flex flex-col items-center gap-3 text-xs font-mono text-ink-500">
        <RsaLogoFull height={36} />
        <div>RIGHT SOURCE AVIATION ACADEMY OS © 2026 — MISSION CONTROL DESIGN SYSTEM</div>
      </footer>
    </div>
  );
};
