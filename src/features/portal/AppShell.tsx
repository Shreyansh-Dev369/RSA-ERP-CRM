import React, { useState, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, GraduationCap, CalendarDays, CircleDollarSign, FileText, Settings, Search, Bell, Sun, Moon, ShieldCheck, LogOut, UserCheck, CreditCard, ChevronRight, Layers, CalendarCheck, CheckSquare, BarChart3, Lock, Database, ShieldAlert, Menu, X } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { sound } from '../../lib/sound';
import { Dashboard } from './Dashboard';
import { CrmKanban } from './CrmKanban';
import { CadetTable } from './CadetTable';
import { InstructorsTable } from './InstructorsTable';
import { CourseBatchManagement } from './CourseBatchManagement';
import { Scheduling } from './Scheduling';
import { AttendanceMonitoring } from './AttendanceMonitoring';
import { Finance } from './Finance';
import { TaskWorkflowBoard } from './TaskWorkflowBoard';
import { DigitalIdCard } from './DigitalIdCard';
import { DocumentsVault } from './DocumentsVault';
import { NotificationsConsole } from './NotificationsConsole';
import { ReportsAnalytics } from './ReportsAnalytics';
import { RolePermissionsMatrix } from './RolePermissionsMatrix';
import { BackupAuditLogs } from './BackupAuditLogs';
import { PhaseTwoTeaser } from './PhaseTwoTeaser';
import { Settings as SettingsView } from './Settings';

interface AppShellProps {
  children?: ReactNode;
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenCommand: () => void;
  onOpenCheatsheet: () => void;
  dark: boolean;
  setDark: (dark: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onLogout: () => void;
  activeRole?: 'admin' | 'teacher' | 'student';
  onSwitchRole?: (role: 'admin' | 'teacher' | 'student') => void;
}

export function AppShell({
  currentTab,
  onSelectTab,
  onOpenCommand,
  onOpenCheatsheet,
  dark,
  setDark,
  soundEnabled,
  setSoundEnabled,
  onLogout,
  activeRole = 'admin',
  onSwitchRole,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'crm', label: 'Admissions CRM', icon: Users, badge: '35+' },
    { id: 'students', label: 'Cadet Roster', icon: GraduationCap },
    { id: 'instructors', label: 'Instructors Roster', icon: UserCheck },
    { id: 'courses', label: 'Course & Batches', icon: Layers },
    { id: 'schedule', label: 'Simulator & Flight Slots', icon: CalendarDays },
    { id: 'attendance', label: 'Ground Attendance', icon: CalendarCheck },
    { id: 'finance', label: 'Fee & Loan Ledgers', icon: CircleDollarSign },
    { id: 'tasks', label: 'Staff Tasks & Workflow', icon: CheckSquare },
    { id: 'idcard', label: 'Cadet Digital Pass', icon: CreditCard },
    { id: 'documents', label: 'DGCA Document Vault', icon: FileText },
    { id: 'notifications', label: 'Notifications Console', icon: Bell },
    { id: 'reports', label: 'Reports & Telemetry', icon: BarChart3 },
    { id: 'roles', label: 'Role Matrix (RBAC)', icon: Lock },
    { id: 'audit', label: 'System Audit Logs', icon: Database },
    { id: 'hr', label: 'HR Suite (P2)', icon: Users, isPhaseTwo: true },
    { id: 'support', label: 'Cadet Helpdesk (P2)', icon: ShieldAlert, isPhaseTwo: true },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (currentTab) {
      case 'overview':
        return <Dashboard onQuickAction={() => {}} onNavigate={onSelectTab} />;
      case 'crm':
        return <CrmKanban />;
      case 'students':
        return <CadetTable />;
      case 'instructors':
        return <InstructorsTable />;
      case 'courses':
        return <CourseBatchManagement />;
      case 'schedule':
        return <Scheduling />;
      case 'attendance':
        return <AttendanceMonitoring />;
      case 'finance':
        return <Finance />;
      case 'tasks':
        return <TaskWorkflowBoard />;
      case 'idcard':
        return <DigitalIdCard />;
      case 'notifications':
        return <NotificationsConsole />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'roles':
        return <RolePermissionsMatrix />;
      case 'documents':
        return <DocumentsVault />;
      case 'audit':
        return <BackupAuditLogs />;
      case 'hr':
        return (
          <PhaseTwoTeaser
            moduleName="HR & Payroll Suite (Phase 2)"
            roadmapItems={['Employee Profile Directory', 'Leave & Shift Rosters', 'Automated Payslip Generation', 'Performance Appraisals']}
          />
        );
      case 'support':
        return (
          <PhaseTwoTeaser
            moduleName="Complaint & Support Desk (Phase 2)"
            roadmapItems={['Cadet Ticketing Queue', 'SLA Escalation Rules', 'Instructor Helpdesk', 'Knowledge Base & FAQs']}
          />
        );
      case 'settings':
        return <SettingsView dark={dark} setDark={setDark} soundEnabled={soundEnabled} setSoundEnabled={setSoundEnabled} />;
      default:
        return <Dashboard onQuickAction={() => {}} onNavigate={onSelectTab} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#EAE0CC] text-slate-950 dark:bg-[#0A0F1F] dark:text-white select-none transition-colors duration-300">
      {/* Desktop Sidebar (hidden on mobile) */}
      <aside
        className={`hidden md:flex relative z-40 flex-col justify-between border-r-2 border-[#C4B196] bg-[#DFD2B7]/90 dark:bg-navy-950/80 dark:border-white/10 backdrop-blur-xl transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="p-4 overflow-y-auto max-h-screen">
          <div className="flex items-center justify-between pb-4 border-b-2 border-[#C4B196] dark:border-white/10">
            <BrandMark size={32} label={!collapsed} subtitle="PILOT COMMAND OS" />
          </div>

          {!collapsed && (
            <div className="mt-3 p-2.5 rounded-xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 flex items-center justify-between shadow-sm">
              <div className="flex flex-col">
                <span className="font-mono text-[9px] text-amber-900 dark:text-gold-400 font-bold uppercase tracking-widest">HQ WING</span>
                <span className="font-display font-bold text-xs text-slate-950 dark:text-white">RSA Pilot Academy (Mumbai)</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </div>
          )}

          <nav className="mt-4 flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    sound.play('tick');
                    onSelectTab(item.id);
                  }}
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-xs font-bold transition-all ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-black/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 rounded-xl bg-amber-600/20 dark:bg-gold-400/20 border-2 border-amber-600/40 dark:border-gold-400/50 shadow-[0_0_15px_rgba(240,180,41,0.25)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}

                  <Icon className={`w-4 h-4 shrink-0 relative z-10 ${isActive ? 'text-amber-800 dark:text-gold-400' : ''}`} />
                  {!collapsed && <span className={`relative z-10 truncate ${isActive ? 'text-slate-950 dark:text-white font-bold' : ''}`}>{item.label}</span>}
                  
                  {!collapsed && item.badge && (
                    <span className="ml-auto relative z-10 font-mono text-[9px] px-1.5 py-0.5 rounded-full bg-amber-600/25 text-amber-950 dark:bg-gold-400/20 dark:text-gold-300 border border-amber-700/40 dark:border-gold-400/30 font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t-2 border-[#C4B196] dark:border-white/10 flex flex-col gap-2 shrink-0">
          <div className="flex items-center justify-between">
            {!collapsed ? (
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center font-mono font-bold text-xs text-white shadow-sm">
                  AV
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-bold text-xs text-slate-950 dark:text-white">Arjun Verma</span>
                  <span className="font-mono text-[10px] text-slate-600 dark:text-slate-300 font-bold">Ops Director</span>
                </div>
              </div>
            ) : (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center font-mono font-bold text-xs text-white mx-auto">
                AV
              </div>
            )}

            {!collapsed && (
              <button
                onClick={onLogout}
                className="p-2 text-slate-600 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Navigation Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[9999] md:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-4/5 max-w-xs bg-[#DFD2B7] dark:bg-navy-950 border-r-2 border-[#C4B196] dark:border-white/10 h-full p-4 flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b-2 border-[#C4B196] dark:border-white/10">
                <BrandMark size={28} label={true} subtitle="PILOT COMMAND OS" />
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-700 dark:text-slate-300">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        sound.play('tick');
                        onSelectTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 px-3 py-3 rounded-xl font-body text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-amber-600/20 text-slate-950 dark:text-white border border-amber-600/40'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-800 dark:text-gold-400' : ''}`} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t-2 border-[#C4B196] dark:border-white/10">
              <button
                onClick={onLogout}
                className="w-full py-3 rounded-xl bg-rose-500/20 text-rose-800 dark:text-rose-400 font-bold text-xs flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Header Top Bar */}
        <header className="h-16 px-4 sm:px-6 border-b-2 border-[#C4B196] dark:border-white/10 bg-[#DFD2B7]/90 dark:bg-navy-950/60 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900 text-slate-900 dark:text-white md:hidden"
              aria-label="Toggle Mobile Menu"
            >
              <Menu className="w-5 h-5 text-amber-700 dark:text-gold-400" />
            </button>

            <button
              onClick={onOpenCommand}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/70 text-slate-800 dark:text-slate-200 hover:border-amber-600/50 w-44 sm:w-80 md:w-96 transition-all shadow-sm font-medium"
            >
              <Search className="w-4 h-4 text-amber-700 dark:text-gold-400 shrink-0" />
              <span className="font-body text-xs truncate text-slate-800 dark:text-slate-200 font-bold">Search cadets, leads...</span>
              <kbd className="ml-auto hidden sm:inline-block font-mono text-[10px] bg-slate-200 dark:bg-navy-800 border border-slate-400 dark:border-white/10 px-2 py-0.5 rounded text-amber-900 dark:text-gold-400 font-bold">
                ⌘K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {onSwitchRole && (
              <div className="hidden sm:flex items-center p-1 rounded-xl bg-[#FAF4E8] dark:bg-navy-900 border-2 border-[#C4B196] dark:border-white/10 font-mono text-[10px] font-bold shadow-sm">
                <span className="px-2 text-amber-800 dark:text-gold-400">ROLE: ADMIN | PREVIEW:</span>
                <button
                  onClick={() => onSwitchRole('teacher')}
                  className="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-950 dark:text-gold-300 font-bold transition-all"
                >
                  TEACHER
                </button>
                <button
                  onClick={() => onSwitchRole('student')}
                  className="px-2 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500 text-sky-950 dark:text-sky-300 font-bold transition-all ml-1"
                >
                  STUDENT
                </button>
              </div>
            )}

            <button
              onClick={() => {
                sound.play('click');
                setDark(!dark);
              }}
              className="p-2.5 rounded-xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900 hover:bg-[#F2E6D0] dark:hover:bg-navy-800 text-slate-800 dark:text-slate-200 transition-colors shadow-sm"
              title="Toggle Color Theme"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-700" />}
            </button>

            <button
              onClick={() => {
                sound.play('click');
                setNotificationsOpen(!notificationsOpen);
              }}
              className="relative p-2.5 rounded-xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900 hover:bg-[#F2E6D0] dark:hover:bg-navy-800 text-slate-800 dark:text-slate-200 transition-colors shadow-sm"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-amber-700 dark:text-gold-400" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            </button>
          </div>
        </header>

        {/* Content Body View Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto font-body">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
