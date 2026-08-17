import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronRight, Activity, Users, GraduationCap, CalendarDays, CircleDollarSign, FileText, BarChart3, Moon, Sun, MapPin, Building2, HelpCircle, ChevronDown, Quote, ChevronLeft } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { AuroraBackground } from '../../components/motion/AuroraBackground';
import { ParticleField } from '../../components/motion/ParticleField';
import { FlightPathHero } from '../../components/motion/FlightPathHero';
import { MagneticButton } from '../../components/motion/MagneticButton';
import { TiltCard } from '../../components/motion/TiltCard';
import { Reveal } from '../../components/motion/Reveal';
import { sound } from '../../lib/sound';

interface LandingPageProps {
  onEnterPortal: () => void;
  onSignIn: () => void;
  dark: boolean;
  setDark: (dark: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export function LandingPage({ onEnterPortal, onSignIn, dark, setDark, soundEnabled, setSoundEnabled }: LandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);

  const featureCards = [
    { title: 'Admissions CRM Kanban', desc: 'Manage enquiries, counseling calls, DGCA document collection, and fee deposits in one pipeline.', accent: 'rose' as const, icon: Users },
    { title: 'Cadet Lifecycle Hub', desc: 'Track ground school attendance, checkrides, Class-1/2 medical renewals, and DGCA exam readiness.', accent: 'violet' as const, icon: GraduationCap },
    { title: 'DGCA Ground School', desc: 'Schedule Navigation, Meteorology, Air Regulations, and RTR(A) theory modules across training wings.', accent: 'amber' as const, icon: CalendarDays },
    { title: 'Simulator & Flight Hours', desc: 'Log A320, B737, ATR72 sim bays and aircraft flight time without double-booking bay conflicts.', accent: 'gold' as const, icon: Activity },
    { title: 'Type Rating Batches', desc: 'Manage endorsement cohorts for A320, B737, and ATR72 multi-engine type rating programs.', accent: 'sky' as const, icon: BarChart3 },
    { title: 'Fee & Education Loan Ledger', desc: 'Track EMI installment schedules, bank loan disbursements, and overdue fee alerts in real-time.', accent: 'emerald' as const, icon: CircleDollarSign },
    { title: 'Digital Credential Vault', desc: 'Provide cadets with holographic digital ID cards, QR verification, and DGCA document storage.', accent: 'sky' as const, icon: FileText },
    { title: 'Multi-City Management', desc: 'Unified operational control across Mumbai, Ahmedabad, Bengaluru, Delhi, and international bases.', accent: 'violet' as const, icon: MapPin },
    { title: 'Telemetry & Analytics', desc: 'Convert instructor utilization and cadet intake metrics into decisive operational strategies.', accent: 'gold' as const, icon: BarChart3 },
  ];

  // Full 6-stage cadet journey (§5)
  const academyWorkflow = [
    { stage: '01', title: 'Admissions Lead Intake', desc: 'Enquiry lead captured via portal/walk-in; counseling scheduled, loan partner assistance initialized.', badge: 'CRM Pipeline' },
    { stage: '02', title: 'Ground School Enrollment', desc: 'Navigation, Meteorology, Air Regs classes logged; Class 2 medical assessment verified.', badge: 'Academics' },
    { stage: '03', title: 'DGCA & RTR(A) Exam Tracking', desc: 'Theory exam readiness tracked; Class 1 medical renewal alerts issued automatically.', badge: 'Exams & Medical' },
    { stage: '04', title: 'Simulator & Flight Logging', desc: 'CPL flight block and A320/B737 sim hours logged with automated clash prevention.', badge: 'Scheduling' },
    { stage: '05', title: 'Type Rating Batch Cohort', desc: 'Multi-engine type rating endorsement completed; checkride check-offs recorded.', badge: 'Type Rating' },
    { stage: '06', title: 'Career Placement & Alumni', desc: 'Holographic QR digital ID issued; cadet transitioned to verified alumni roster.', badge: 'Placement & ID' },
  ];

  // Testimonials Carousel (§5)
  const testimonials = [
    { quote: "RSA OS transformed how our flight instructors log simulator blocks. Zero bay overlap conflicts since deployment.", name: "Capt. Vikram Singh", role: "Chief Flight Examiner (Mumbai HQ)" },
    { quote: "Tracking DGCA Class 1 medical renewals and education loan EMI disbursements used to take hours. Now it takes seconds.", name: "Arjun Verma", role: "Director of Flight Operations" },
    { quote: "Having my flight hours, ground school schedule, and holographic digital QR ID card in one place is incredible.", name: "Zoya Khan", role: "Cadet Pilot (A320 Type Rating)" },
    { quote: "The Admissions CRM Kanban allowed our counseling team to scale lead conversion by 31.8% across 4 multi-city wings.", name: "Meera Iyer", role: "Admissions Counselor Lead" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const faqs = [
    { q: 'Can RSA OS track DGCA Class 1 and Class 2 medical renewal dates per cadet?', a: 'Yes. RSA OS maintains automated medical expiration tracking with advance alert banners for renewal dates.' },
    { q: 'Does RSA OS support multiple flight academy locations?', a: 'Absolutely. Built natively for multi-city flight academies with location-filtered views across Mumbai, Ahmedabad, Bengaluru, Delhi, and international bases.' },
    { q: 'Can flight instructors log simulator hours directly from mobile devices?', a: 'Yes. The interface is fully responsive, allowing instructors and counselors to update flight slots and lead notes from any phone or tablet.' },
  ];

  return (
    <div className="relative min-h-screen bg-[#EAE0CC] text-slate-950 dark:bg-[#0A0F1F] dark:text-white overflow-hidden select-none transition-colors duration-300">
      <AuroraBackground className="min-h-screen">
        <ParticleField count={45} />

        {/* Global Landing Navigation Bar */}
        <header className="relative z-50 flex items-center justify-between px-6 lg:px-16 py-6 border-b-2 border-[#C4B196] dark:border-white/10 backdrop-blur-xl bg-[#DFD2B7]/90 dark:bg-navy-950/40 shadow-sm">
          <BrandMark subtitle="PILOT ACADEMY COMMAND OS" />

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDark(!dark)}
              className="p-2.5 rounded-xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 hover:bg-[#F2E6D0] dark:hover:bg-navy-800 text-slate-900 dark:text-slate-300 transition-colors shadow-sm"
              title="Toggle Dark Cream Light / Dark Mode"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-700" />}
            </button>

            <button
              onClick={onSignIn}
              className="font-body text-xs font-bold text-slate-900 dark:text-slate-300 hover:text-amber-800 dark:hover:text-white px-4 py-2 transition-colors hidden sm:block"
            >
              Sign In
            </button>

            <MagneticButton
              onClick={onEnterPortal}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 dark:from-gold-400 dark:to-amber-500 text-white dark:text-slate-950 font-display text-xs font-bold shadow-[0_0_20px_rgba(240,180,41,0.3)] hover:brightness-110"
            >
              <span>Enter Command Deck</span>
              <ChevronRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-12 text-center flex flex-col items-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-amber-700/40 dark:border-gold-400/30 bg-amber-600/15 dark:bg-gold-400/10 text-amber-900 dark:text-gold-400 font-mono text-xs font-bold mb-6 shadow-sm">
              <Activity className="w-3.5 h-3.5 animate-pulse text-amber-700 dark:text-gold-400" />
              <span>RSA OS · PILOT ACADEMY OPERATING SYSTEM V1.0</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1] max-w-4xl">
              The Command Deck For <i className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-sky-700 dark:from-gold-400 dark:via-amber-400 dark:to-sky-400">Modern Pilot Academies.</i>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="font-body text-base sm:text-lg text-slate-800 dark:text-slate-300 max-w-2xl mt-6 leading-relaxed font-medium">
              RSA OS unifies cadet records, DGCA ground school, A320/B737 simulator slots, education loan ledgers, and multi-city operations into one calm flight deck.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="w-full">
            <FlightPathHero />
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
              <MagneticButton
                onClick={onEnterPortal}
                className="px-8 py-4 rounded-2xl bg-amber-600 dark:bg-gold-400 hover:brightness-110 text-white dark:text-slate-950 font-display font-bold text-sm shadow-[0_0_30px_rgba(240,180,41,0.4)]"
              >
                <span>Launch RSA OS Command Deck</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <button
                onClick={onSignIn}
                className="px-8 py-4 rounded-2xl border-2 border-[#C4B196] dark:border-white/15 bg-[#FAF4E8] dark:bg-navy-900/60 hover:bg-[#F2E6D0] dark:hover:bg-navy-800 text-slate-950 dark:text-white font-display text-sm font-bold backdrop-blur-md transition-colors shadow-sm"
              >
                Crew Access Sign In
              </button>
            </div>
          </Reveal>

          {/* Animated Stat Strip */}
          <Reveal delay={0.4} className="w-full mt-16">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto p-6 rounded-2xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/50 backdrop-blur-xl shadow-lg">
              <div className="flex flex-col items-center p-3">
                <span className="font-mono text-3xl sm:text-4xl font-bold text-amber-800 dark:text-gold-400">1,400+</span>
                <span className="font-body text-xs text-slate-700 dark:text-slate-400 uppercase tracking-widest mt-1 font-bold">Cadets Trained</span>
              </div>
              <div className="flex flex-col items-center p-3 border-x-2 border-[#C4B196] dark:border-white/10">
                <span className="font-mono text-3xl sm:text-4xl font-bold text-sky-700 dark:text-sky-400">50+</span>
                <span className="font-body text-xs text-slate-700 dark:text-slate-400 uppercase tracking-widest mt-1 font-bold">Active Batches</span>
              </div>
              <div className="flex flex-col items-center p-3 border-r-2 border-[#C4B196] dark:border-white/10">
                <span className="font-mono text-3xl sm:text-4xl font-bold text-violet-700 dark:text-violet-400">4,800+</span>
                <span className="font-body text-xs text-slate-700 dark:text-slate-400 uppercase tracking-widest mt-1 font-bold">Sim Hours Logged</span>
              </div>
              <div className="flex flex-col items-center p-3">
                <span className="font-mono text-3xl sm:text-4xl font-bold text-emerald-700 dark:text-emerald-400">98%</span>
                <span className="font-body text-xs text-slate-700 dark:text-slate-400 uppercase tracking-widest mt-1 font-bold">DGCA Pass Rate</span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Multi-Location Training Centers Strip */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 py-12">
          <div className="p-6 rounded-2xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div>
              <span className="font-mono text-xs text-amber-800 dark:text-gold-400 font-bold uppercase tracking-widest">MULTI-CITY ACADEMY WINGS</span>
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white mt-1">Unified Command Across Training Hubs</h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              {['Mumbai (HQ)', 'Ahmedabad', 'Bengaluru', 'Delhi', 'International Bases'].map((loc) => (
                <span key={loc} className="px-3.5 py-1.5 rounded-xl border-2 border-amber-700/40 dark:border-gold-400/30 bg-[#FEF3C7] dark:bg-gold-400/10 text-amber-900 dark:text-gold-300 font-bold flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-700 dark:text-gold-400" /> {loc}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Full 6-Stage Cadet Journey Timeline (§5) */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 py-16">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="font-mono text-xs text-amber-800 dark:text-gold-400 font-bold tracking-widest uppercase">THE CADET JOURNEY</span>
              <h2 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">How RSA OS Powers The Academy (6 Stages)</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {academyWorkflow.map((item) => (
              <TiltCard key={item.stage} accentColor="gold" className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xl font-bold text-amber-800 dark:text-gold-400">{item.stage}</span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-900 dark:bg-gold-400/20 dark:text-gold-300 border border-amber-600/30 dark:border-gold-400/30 font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-2">{item.title}</h3>
                  <p className="font-body text-xs text-slate-800 dark:text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Testimonials Carousel (§5) */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-16">
          <Reveal>
            <div className="text-center mb-10">
              <span className="font-mono text-xs text-amber-800 dark:text-gold-400 font-bold tracking-widest uppercase">ACADEMY VERIFICATION</span>
              <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white mt-1">Flight Crew & Staff Testimonials</h2>
            </div>

            <TiltCard accentColor="gold" className="p-8 relative">
              <Quote className="w-10 h-10 text-amber-700/30 dark:text-gold-400/30 mb-4" />
              <p className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white leading-relaxed">
                "{testimonials[testimonialIdx].quote}"
              </p>

              <div className="mt-6 pt-4 border-t border-amber-900/15 dark:border-white/10 flex items-center justify-between font-mono text-xs">
                <div>
                  <div className="font-bold text-amber-800 dark:text-gold-400">{testimonials[testimonialIdx].name}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 font-bold">{testimonials[testimonialIdx].role}</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                    className="p-2 rounded-lg border border-amber-900/20 dark:border-white/10 hover:bg-amber-500/20"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setTestimonialIdx((prev) => (prev + 1) % testimonials.length)}
                    className="p-2 rounded-lg border border-amber-900/20 dark:border-white/10 hover:bg-amber-500/20"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </section>

        {/* 9 Feature Cards Grid */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 py-16">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="font-mono text-xs text-amber-800 dark:text-gold-400 font-bold tracking-widest uppercase">COMPLETE CAPABILITIES</span>
              <h2 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">9 Modules, One Calibrated Instrument</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={index * 0.05}>
                  <TiltCard accentColor={card.accent} className="p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs text-slate-500 font-bold">0{index + 1}</span>
                        <div className="p-2.5 rounded-xl bg-slate-900/10 dark:bg-gold-400/10 text-slate-900 dark:text-gold-400 border border-slate-900/20 dark:border-gold-400/20">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-2">{card.title}</h3>
                      <p className="font-body text-xs text-slate-800 dark:text-slate-400 leading-relaxed font-medium">{card.desc}</p>
                    </div>

                    <div className="flex items-center gap-1 font-mono text-xs text-slate-900 dark:text-gold-400 font-bold mt-6">
                      <span>Explore module</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="relative z-10 max-w-3xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <span className="font-mono text-xs text-amber-800 dark:text-gold-400 font-bold tracking-widest uppercase">FREQUENTLY ASKED</span>
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white mt-1">Prospective Cadet & System FAQs</h2>
          </div>

          <div className="flex flex-col gap-3 font-body text-xs">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-4 flex items-center justify-between font-bold text-slate-950 dark:text-white text-left"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-700 dark:text-gold-400 shrink-0" /> {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 pt-1 text-slate-800 dark:text-slate-300 leading-relaxed border-t border-[#C4B196] dark:border-white/5 font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 border-t-2 border-[#C4B196] dark:border-white/10 py-8 px-6 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-700 dark:text-slate-500 bg-[#DFD2B7] dark:bg-navy-950 font-bold">
          <BrandMark size={28} />
          <span>© 2026 RSA OS · PILOT ACADEMY OPERATING SYSTEM</span>
          <span>MUMBAI · AHMEDABAD · BENGALURU · DELHI</span>
        </footer>
      </AuroraBackground>
    </div>
  );
}
