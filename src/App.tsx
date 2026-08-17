import React, { useState, useEffect, lazy, Suspense } from 'react';
import { ToastProvider } from './components/ui/ToastSystem';
import { PaperPlaneCursor } from './components/motion/PaperPlaneCursor';
import { Preloader } from './components/ui/Preloader';
import { CommandPalette } from './components/ui/CommandPalette';
import { ShortcutCheatsheet } from './components/ui/ShortcutCheatsheet';

// Lazy-loaded route bundles for proper code splitting across Landing, Auth, Admin Shell, Teacher, and Student panels
const LandingPage = lazy(() => import('./features/landing/LandingPage').then((m) => ({ default: m.LandingPage })));
const AuthLayout = lazy(() => import('./features/auth/AuthLayout').then((m) => ({ default: m.AuthLayout })));
const Login = lazy(() => import('./features/auth/Login').then((m) => ({ default: m.Login })));
const Signup = lazy(() => import('./features/auth/Signup').then((m) => ({ default: m.Signup })));
const OtpVerification = lazy(() => import('./features/auth/OtpVerification').then((m) => ({ default: m.OtpVerification })));
const ForgotPassword = lazy(() => import('./features/auth/ForgotPassword').then((m) => ({ default: m.ForgotPassword })));
const InvitationFlow = lazy(() => import('./features/auth/InvitationFlow').then((m) => ({ default: m.InvitationFlow })));

const AppShell = lazy(() => import('./features/portal/AppShell').then((m) => ({ default: m.AppShell })));
const TeacherPanel = lazy(() => import('./features/portal/TeacherPanel').then((m) => ({ default: m.TeacherPanel })));
const StudentPanel = lazy(() => import('./features/portal/StudentPanel').then((m) => ({ default: m.StudentPanel })));

export default function App() {
  const [booting, setBooting] = useState<boolean>(() => sessionStorage.getItem('rsa-ready') !== 'yes');
  const [view, setView] = useState<'landing' | 'auth' | 'portal'>('landing');
  const [activeRole, setActiveRole] = useState<'admin' | 'teacher' | 'student'>('admin');
  const [authStep, setAuthStep] = useState<'login' | 'signup' | 'otp' | 'forgot' | 'invite'>('login');
  const [portalTab, setPortalTab] = useState<string>('overview');
  
  const [dark, setDark] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [cheatsheetOpen, setCheatsheetOpen] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('captain@rsaos.app');

  // Handle Theme Toggle on document.documentElement (dark vs warm cream light mode)
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        if (e.key === 'Escape') {
          setCommandOpen(false);
          setCheatsheetOpen(false);
        }
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === '?') {
        e.preventDefault();
        setCheatsheetOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setCheatsheetOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePreloaderDone = () => {
    sessionStorage.setItem('rsa-ready', 'yes');
    setBooting(false);
  };

  if (booting) {
    return <Preloader onDone={handlePreloaderDone} />;
  }

  return (
    <ToastProvider>
      <PaperPlaneCursor />

      <Suspense fallback={<div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center font-mono text-gold-400 font-bold">LOADING RSA OS MODULE...</div>}>
        {/* LANDING PAGE */}
        {view === 'landing' && (
          <LandingPage
            onEnterPortal={() => {
              setActiveRole('admin');
              setView('portal');
            }}
            onSignIn={() => {
              setAuthStep('login');
              setView('auth');
            }}
            dark={dark}
            setDark={setDark}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
          />
        )}

        {/* AUTH SUITE */}
        {view === 'auth' && (
          <AuthLayout backToSite={() => setView('landing')}>
            {authStep === 'login' && (
              <Login
                onLoginSuccess={(user) => {
                  setUserEmail(user.email);
                  setView('portal');
                }}
                onGoSignup={() => setAuthStep('signup')}
                onGoForgot={() => setAuthStep('forgot')}
              />
            )}

            {authStep === 'signup' && (
              <Signup
                onSignupComplete={(email) => {
                  setUserEmail(email);
                  setAuthStep('otp');
                }}
                onGoLogin={() => setAuthStep('login')}
              />
            )}

            {authStep === 'otp' && (
              <OtpVerification
                email={userEmail}
                onVerified={() => setView('portal')}
              />
            )}

            {authStep === 'forgot' && (
              <ForgotPassword onBackToLogin={() => setAuthStep('login')} />
            )}

            {authStep === 'invite' && (
              <InvitationFlow onAccepted={() => setView('portal')} />
            )}
          </AuthLayout>
        )}

        {/* ADMIN, TEACHER & STUDENT PORTALS */}
        {view === 'portal' && (
          <>
            {activeRole === 'admin' && (
              <AppShell
                currentTab={portalTab}
                onSelectTab={setPortalTab}
                onOpenCommand={() => setCommandOpen(true)}
                onOpenCheatsheet={() => setCheatsheetOpen(true)}
                dark={dark}
                setDark={setDark}
                soundEnabled={soundEnabled}
                setSoundEnabled={setSoundEnabled}
                onLogout={() => setView('landing')}
                activeRole={activeRole}
                onSwitchRole={setActiveRole}
              />
            )}

            {activeRole === 'teacher' && (
              <TeacherPanel
                dark={dark}
                setDark={setDark}
                onLogout={() => setView('landing')}
                onSwitchRole={setActiveRole}
              />
            )}

            {activeRole === 'student' && (
              <StudentPanel
                dark={dark}
                setDark={setDark}
                onLogout={() => setView('landing')}
                onSwitchRole={setActiveRole}
              />
            )}
          </>
        )}
      </Suspense>

      {/* OVERLAYS */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectRoute={(id) => {
          setPortalTab(id);
          setView('portal');
        }}
        onQuickAction={(actionId) => {
          setView('portal');
          if (actionId === 'action-cadet') setPortalTab('students');
          if (actionId === 'action-payment') setPortalTab('finance');
          if (actionId === 'action-sim') setPortalTab('schedule');
        }}
      />

      <ShortcutCheatsheet
        isOpen={cheatsheetOpen}
        onClose={() => setCheatsheetOpen(false)}
      />
    </ToastProvider>
  );
}
