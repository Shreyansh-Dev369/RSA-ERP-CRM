import React, { useState } from 'react';
import { Compass, Shield, UserCheck, GraduationCap, Sparkles, DollarSign, Calendar, BarChart3, Users, Bell, Layers, Play, Settings, Menu, X, LogOut, CheckCircle2 } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { LandingPage } from './components/LandingPage';
import { AuthScreen } from './components/AuthScreen';
import { DigitalIdCard } from './components/Student/DigitalIdCard';
import {
  AdminDashboardScreen,
  LeadPipelineScreen,
  StudentDirectoryScreen,
  FeeManagementScreen,
  CourseBatchScreen,
  ReportsAnalyticsScreen,
  HrmsScreen
} from './components/screens/AdminScreens';
import {
  TeacherDashboardScreen,
  TakeAttendanceScreen,
  AssignmentsScreen
} from './components/screens/TeacherScreens';
import {
  StudentDashboardScreen,
  StudentFeeTimetableTicketsScreen
} from './components/screens/StudentScreens';
import {
  NotificationPanel,
  SettingsScreen,
  Error404Screen
} from './components/screens/SharedScreens';
import { ComponentLibrary } from './components/screens/ComponentLibrary';
import { Badge } from './components/ui/Badge';
import { Button } from './components/ui/Button';

export default function App() {
  // Navigation & View States
  const [showPreloader, setShowPreloader] = useState(true);
  const [viewMode, setViewMode] = useState('app'); // 'landing' | 'auth' | 'app' | 'library' | 'digital-id'
  const [userRole, setUserRole] = useState('admin'); // 'admin' | 'teacher' | 'student'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle successful login from Auth prototype
  const handleLoginSuccess = (userData) => {
    setUserRole(userData.role);
    setViewMode('app');
    setActiveTab('dashboard');
  };

  // Replay preloader trigger
  const handleReplayPreloader = () => {
    setShowPreloader(true);
  };

  // Sidebar Nav Items based on current role
  const roleNavItems = {
    admin: [
      { id: 'dashboard', label: 'Command Deck', icon: Shield, module: 'admin' },
      { id: 'leads', label: 'Lead Pipeline', icon: Sparkles, module: 'crm' },
      { id: 'students', label: 'Student Roster', icon: GraduationCap, module: 'student' },
      { id: 'fees', label: 'Fee & Accounts', icon: DollarSign, module: 'accounts' },
      { id: 'timetable', label: 'Course Timetable', icon: Calendar, module: 'attendance' },
      { id: 'reports', label: 'Reports & Analytics', icon: BarChart3, module: 'erp' },
      { id: 'hrms', label: 'HRMS & Staff', icon: Users, module: 'hrms' },
    ],
    teacher: [
      { id: 'dashboard', label: 'Schedule & Deck', icon: UserCheck, module: 'teacher' },
      { id: 'attendance', label: 'Take Attendance', icon: CheckCircle2, module: 'attendance' },
      { id: 'assignments', label: 'Assignments', icon: Calendar, module: 'erp' },
    ],
    student: [
      { id: 'dashboard', label: 'Cadet Portal', icon: GraduationCap, module: 'student' },
      { id: 'idcard', label: 'Digital ID Pass', icon: Compass, module: 'accounts' },
      { id: 'receipts', label: 'Receipts & Tickets', icon: DollarSign, module: 'accounts' },
    ]
  };

  const navItems = roleNavItems[userRole] || roleNavItems.admin;

  return (
    <div className="min-h-screen bg-paper text-ink-900 font-inter selection:bg-teal-500 selection:text-white flex flex-col">
      
      {/* Interactive Motion Preloader (§4) */}
      {showPreloader && (
        <Preloader onComplete={() => setShowPreloader(false)} />
      )}

      {/* View Switcher Top Bar (Global Controls for Reviewers) */}
      <header className="bg-ink-950 text-white px-4 py-2 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 text-xs font-mono z-30">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-teal-400 font-bold">
            <Compass className="w-4 h-4" />
            <span>RIGHT SOURCE OS</span>
          </div>
          <span className="text-white/20">|</span>
          <div className="flex items-center gap-1 text-ink-300">
            <span>PERSPECTIVE:</span>
            <select
              value={userRole}
              onChange={(e) => { setUserRole(e.target.value); setActiveTab('dashboard'); }}
              className="bg-ink-900 text-teal-400 font-mono text-xs px-2 py-1 rounded border border-white/10 outline-none"
            >
              <option value="admin">Admin / Ops</option>
              <option value="teacher">Flight Instructor</option>
              <option value="student">Student Cadet</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('landing')}
            className={`px-2.5 py-1 rounded transition-colors ${viewMode === 'landing' ? 'bg-teal-500 text-white font-bold' : 'text-ink-300 hover:text-white'}`}
          >
            Landing Page
          </button>
          <button
            onClick={() => setViewMode('auth')}
            className={`px-2.5 py-1 rounded transition-colors ${viewMode === 'auth' ? 'bg-teal-500 text-white font-bold' : 'text-ink-300 hover:text-white'}`}
          >
            Auth Prototype (§5)
          </button>
          <button
            onClick={() => setViewMode('app')}
            className={`px-2.5 py-1 rounded transition-colors ${viewMode === 'app' ? 'bg-teal-500 text-white font-bold' : 'text-ink-300 hover:text-white'}`}
          >
            Workspace App
          </button>
          <button
            onClick={() => setViewMode('library')}
            className={`px-2.5 py-1 rounded transition-colors ${viewMode === 'library' ? 'bg-teal-500 text-white font-bold' : 'text-ink-300 hover:text-white'}`}
          >
            Design Showcase (§7)
          </button>
          <button
            onClick={handleReplayPreloader}
            className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-teal-300 flex items-center gap-1"
          >
            <Play className="w-3 h-3" /> Replay Preloader
          </button>
        </div>
      </header>

      {/* Render Landing Page View */}
      {viewMode === 'landing' && (
        <LandingPage
          onNavigateToAuth={() => setViewMode('auth')}
          onReplayPreloader={handleReplayPreloader}
          onOpenApp={(role) => { setUserRole(role); setViewMode('app'); }}
        />
      )}

      {/* Render Auth Screen View */}
      {viewMode === 'auth' && (
        <AuthScreen onLoginSuccess={handleLoginSuccess} initialRole={userRole} />
      )}

      {/* Render Design System Showcase View */}
      {viewMode === 'library' && (
        <div className="max-w-7xl mx-auto p-6 md:p-10 w-full flex-1">
          <ComponentLibrary />
        </div>
      )}

      {/* Render Main In-App Workspace View */}
      {viewMode === 'app' && (
        <div className="flex-1 flex overflow-hidden">
          
          {/* Sidebar Nav */}
          <aside className={`bg-ink-950 text-white border-r border-white/10 flex flex-col justify-between transition-all duration-200 ${sidebarCollapsed ? 'w-16' : 'w-64'} hidden md:flex`}>
            <div>
              {/* Sidebar Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                {!sidebarCollapsed && (
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-xs font-bold font-display text-white">RIGHT SOURCE</h2>
                      <p className="text-[9px] font-mono text-teal-400 tracking-widest uppercase">ACADEMY OS</p>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="p-1 rounded-lg text-ink-500 hover:text-white"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="p-2 space-y-1">
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 relative ${
                        isActive
                          ? 'bg-teal-500 text-white font-bold shadow-lg shadow-teal-500/20'
                          : 'text-ink-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {/* Active Pill Glow */}
                      {isActive && (
                        <span className="absolute -left-1 top-2 bottom-2 w-1 rounded-r-full bg-teal-400 shadow-[0_0_8px_#36B5AE]" />
                      )}
                      <IconComp className="w-4 h-4 stroke-[2]" />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar User Profile Footer */}
            <div className="p-4 border-t border-white/10 flex items-center justify-between">
              {!sidebarCollapsed && (
                <div className="flex items-center gap-2 text-xs font-mono">
                  <div className="w-7 h-7 rounded-full bg-teal-500/20 text-teal-400 font-bold flex items-center justify-center">
                    {userRole === 'admin' ? 'AV' : userRole === 'teacher' ? 'RS' : 'EH'}
                  </div>
                  <div>
                    <div className="font-bold text-white leading-none">
                      {userRole === 'admin' ? 'Capt. Vance' : userRole === 'teacher' ? 'Capt. Sharma' : 'Cadet Hunt'}
                    </div>
                    <span className="text-[10px] text-teal-400 uppercase">{userRole}</span>
                  </div>
                </div>
              )}
              <button onClick={() => setViewMode('auth')} className="text-ink-500 hover:text-module-alert" title="Sign out">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 flex flex-col overflow-y-auto bg-paper-tint">
            
            {/* Top Workspace Bar */}
            <div className="bg-white border-b border-ink-900/10 px-6 py-3.5 flex items-center justify-between sticky top-0 z-20">
              <div className="flex items-center gap-3">
                <Badge module={userRole === 'admin' ? 'admin' : userRole === 'teacher' ? 'teacher' : 'student'}>
                  {userRole.toUpperCase()} SCOPE
                </Badge>
                <span className="text-xs font-mono text-ink-500">SYS_TIME: 12:59 UTC</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  className="p-2 rounded-xl bg-paper-tint hover:bg-ink-900/5 text-ink-700 relative"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-module-alert animate-ping" />
                </button>
              </div>
            </div>

            {/* Content Views */}
            <div className="p-6 md:p-8 flex-1">
              
              {/* Admin Views */}
              {userRole === 'admin' && (
                <>
                  {activeTab === 'dashboard' && <AdminDashboardScreen />}
                  {activeTab === 'leads' && <LeadPipelineScreen />}
                  {activeTab === 'students' && <StudentDirectoryScreen />}
                  {activeTab === 'fees' && <FeeManagementScreen />}
                  {activeTab === 'timetable' && <CourseBatchScreen />}
                  {activeTab === 'reports' && <ReportsAnalyticsScreen />}
                  {activeTab === 'hrms' && <HrmsScreen />}
                </>
              )}

              {/* Teacher Views */}
              {userRole === 'teacher' && (
                <>
                  {activeTab === 'dashboard' && <TeacherDashboardScreen onTakeAttendanceClick={() => setActiveTab('attendance')} />}
                  {activeTab === 'attendance' && <TakeAttendanceScreen />}
                  {activeTab === 'assignments' && <AssignmentsScreen />}
                </>
              )}

              {/* Student Views */}
              {userRole === 'student' && (
                <>
                  {activeTab === 'dashboard' && <StudentDashboardScreen onViewIdCard={() => setActiveTab('idcard')} />}
                  {activeTab === 'idcard' && <DigitalIdCard />}
                  {activeTab === 'receipts' && <StudentFeeTimetableTicketsScreen />}
                </>
              )}

              {/* Shared Settings */}
              {activeTab === 'settings' && <SettingsScreen />}
            </div>
          </main>

          {/* Shared Notifications Drawer */}
          <NotificationPanel isOpen={isNotificationOpen} onClose={() => setIsNotificationOpen(false)} />
        </div>
      )}

    </div>
  );
}
