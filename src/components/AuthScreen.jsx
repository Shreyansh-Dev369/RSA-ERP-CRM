import React, { useState, useEffect } from 'react';
import { Shield, UserCheck, GraduationCap, ArrowRight, Lock, Mail, User, Building, Compass, Sparkles, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';

export const AuthScreen = ({ onLoginSuccess, initialRole = 'admin' }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState(initialRole); // 'admin' | 'teacher' | 'student'
  const [signupStep, setSignupStep] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [employeeOrStudentId, setEmployeeOrStudentId] = useState('');
  const [course, setCourse] = useState('Commercial Pilot License (CPL)');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-advance rotating product slides (5s loop)
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, []);

  const roleColors = {
    admin: { name: 'Admin / Staff', accent: '#149C90', glow: 'rgba(20, 156, 144, 0.3)', icon: Shield },
    teacher: { name: 'Flight Instructor', accent: '#7C5CFC', glow: 'rgba(124, 92, 252, 0.3)', icon: UserCheck },
    student: { name: 'Student Cadet', accent: '#FF9F43', glow: 'rgba(255, 159, 67, 0.3)', icon: GraduationCap },
  };

  const activeRoleConfig = roleColors[role];

  const slides = [
    {
      title: "One system, every panel",
      subtitle: "Unified mission control connecting flight simulator ops, cadet rosters, CRM pipelines, and finance.",
      accent: "#149C90",
      graphic: (
        <div className="relative w-48 h-48 rounded-full border border-teal-500/20 flex items-center justify-center">
          <div className="absolute inset-4 rounded-full border border-dashed border-teal-400/30 animate-spin" style={{ animationDuration: '30s' }} />
          <div className="absolute w-24 h-24 rounded-full bg-teal-500/10 border border-teal-400/40 flex items-center justify-center">
            <Compass className="w-10 h-10 text-teal-400 animate-pulse" />
          </div>
          <div className="absolute top-2 right-4 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-[10px] font-mono text-teal-300">
            ALT: 12,500 FT
          </div>
          <div className="absolute bottom-4 left-2 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-[10px] font-mono text-teal-300">
            HDG: 270° W
          </div>
        </div>
      )
    },
    {
      title: "Live attendance, live fees",
      subtitle: "Instant bio-metric flight log verification paired with real-time Gold fee reconciliation.",
      accent: "#D4A017",
      graphic: (
        <div className="relative w-48 h-48 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
            <span className="text-xs font-mono text-amber-400">GOLD ACCOUNTS</span>
            <Badge module="accounts" size="sm">VERIFIED</Badge>
          </div>
          <div className="text-2xl font-mono font-bold text-amber-300">$142,800.00</div>
          <div className="w-full bg-amber-500/20 h-2 rounded-full overflow-hidden">
            <div className="bg-amber-400 h-full w-4/5" />
          </div>
        </div>
      )
    },
    {
      title: "From first enquiry to alumni",
      subtitle: "Full-lifecycle CRM lead scoring, flight simulator scheduling, and digital license issuance.",
      accent: "#FF4D8D",
      graphic: (
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div className="w-40 h-40 rounded-3xl bg-pink-500/10 border border-pink-500/30 flex flex-col p-4 justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400" />
              <span className="text-xs font-mono text-pink-300 font-bold">CADET PIPELINE</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 rounded bg-pink-400/40 w-full" />
              <div className="h-2 rounded bg-pink-400/60 w-3/4" />
              <div className="h-2 rounded bg-pink-400 w-1/2" />
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required credentials');
      return;
    }

    if (isSignup && signupStep === 1) {
      setSignupStep(2);
      return;
    }

    setIsLoading(true);

    // Simulate authentic authentication
    setTimeout(() => {
      setIsLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess({
          email,
          role,
          name: fullName || (role === 'admin' ? 'Capt. Alex Vance' : role === 'teacher' ? 'Capt. Ryan Sharma' : 'Cadet Ethan Hunt')
        });
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-ink-950 text-white flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Animated Drifting Flight Path SVG Lines (6-10% opacity) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" xmlns="http://www.w3.org/2000/svg">
        <pattern id="flight-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <circle cx="40" cy="40" r="1.5" fill="#36B5AE" />
          <path d="M 80 0 L 0 80 M 0 0 L 80 80" stroke="#149C90" strokeWidth="0.5" strokeDasharray="4 4" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#flight-grid)" />
        <path d="M -100 200 Q 400 100 900 600 T 1600 300" stroke="#36B5AE" strokeWidth="1.5" fill="none" strokeDasharray="8 8" className="animate-pulse" />
      </svg>

      {/* Main Split Screen Container */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        {/* Left Column 55%: Auth Form Glass Card */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-md glass-panel p-6 md:p-8 rounded-3xl relative border border-white/10 shadow-2xl">
            
            {/* Glow retint behind card */}
            <div
              className="absolute -inset-1 rounded-3xl blur-2xl opacity-20 pointer-events-none transition-all duration-300"
              style={{ backgroundColor: activeRoleConfig.accent }}
            />

            {/* Wordmark Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400">
                <Compass className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h2 className="text-lg font-bold font-display tracking-tight text-white">RIGHT SOURCE AVIATION</h2>
                <p className="text-[11px] font-mono text-teal-400 tracking-widest uppercase">ACADEMY OS v4.2</p>
              </div>
            </div>

            {/* Role-Aware Tabs */}
            <div className="flex bg-ink-900/90 rounded-2xl p-1 mb-6 border border-white/10">
              {Object.keys(roleColors).map((rKey) => {
                const rObj = roleColors[rKey];
                const IconComponent = rObj.icon;
                const isActive = role === rKey;
                return (
                  <button
                    key={rKey}
                    type="button"
                    onClick={() => setRole(rKey)}
                    className={`flex-1 py-2 text-xs font-medium rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 ${
                      isActive ? 'bg-ink-800 text-white shadow-md' : 'text-ink-500 hover:text-ink-300'
                    }`}
                    style={{
                      borderBottom: isActive ? `2px solid ${rObj.accent}` : '2px solid transparent'
                    }}
                  >
                    <IconComponent className="w-3.5 h-3.5" style={{ color: isActive ? rObj.accent : undefined }} />
                    <span className="truncate">{rObj.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Form Title & Subtitle */}
            <div className="mb-6">
              <h3 className="text-xl font-bold font-display text-white">
                {isSignup ? `Cadet Registration (Step ${signupStep}/2)` : `Sign in to ${activeRoleConfig.name}`}
              </h3>
              <p className="text-xs text-ink-300 font-sans mt-1">
                {isSignup
                  ? 'Complete cadet enrollment for academy access.'
                  : 'Enter your pilot credentials to access flight systems.'}
              </p>
            </div>

            {/* Multi-step Stepper for Signup */}
            {isSignup && (
              <div className="flex items-center gap-2 mb-6">
                <div className={`h-1 flex-1 rounded-full transition-colors ${signupStep >= 1 ? 'bg-teal-400' : 'bg-ink-800'}`} />
                <div className={`h-1 flex-1 rounded-full transition-colors ${signupStep >= 2 ? 'bg-teal-400' : 'bg-ink-800'}`} />
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignup && signupStep === 2 ? (
                <>
                  <Input
                    label="Full Name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    isDark
                    icon={User}
                    placeholder="Cadet John Doe"
                  />
                  <Input
                    label={role === 'student' ? 'Intended Aviation Course' : 'Employee ID'}
                    type="text"
                    value={role === 'student' ? course : employeeOrStudentId}
                    onChange={(e) => role === 'student' ? setCourse(e.target.value) : setEmployeeOrStudentId(e.target.value)}
                    isDark
                    icon={Building}
                    placeholder={role === 'student' ? 'Commercial Pilot License' : 'EMP-9021'}
                  />
                </>
              ) : (
                <>
                  <Input
                    label="Academy Email / Flight ID"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    isDark
                    icon={Mail}
                    error={error}
                    placeholder="pilot@rightsource.aero"
                  />

                  <Input
                    label="Flight Deck Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    isDark
                    icon={Lock}
                    showPasswordStrength={isSignup}
                    placeholder="••••••••"
                  />
                </>
              )}

              {!isSignup && (
                <div className="flex justify-end text-xs">
                  <a href="#forgot" className="text-teal-400 hover:text-teal-300 transition-colors">
                    Forgot password?
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
                isLoading={isLoading}
                accentColor={activeRoleConfig.accent}
              >
                {isSignup ? (signupStep === 1 ? 'Next: Role Info' : 'Complete Registration') : 'Access Flight Deck'}
              </Button>
            </form>

            {/* Card Footer Toggle */}
            <div className="mt-6 pt-4 border-t border-white/10 text-center text-xs font-sans text-ink-300">
              {isSignup ? 'Already have an academy account?' : "Don't have an academy account?"}{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSignup(!isSignup);
                  setSignupStep(1);
                  setError('');
                }}
                className="text-teal-400 font-semibold hover:underline ml-1"
              >
                {isSignup ? 'Sign in' : 'Request Access'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column 45%: Product Value Slider Glass Panel */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col justify-between h-[520px] relative overflow-hidden">
            
            {/* Background Accent Blur */}
            <div
              className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-500"
              style={{ backgroundColor: slides[activeSlide].accent }}
            />

            {/* Top Indicator */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-teal-400 uppercase tracking-widest">
                PRODUCT PLATFORM OVERVIEW
              </span>
              <span className="text-xs font-mono text-ink-500">0{activeSlide + 1} / 03</span>
            </div>

            {/* Slide Graphic Motif */}
            <div className="my-6 flex justify-center items-center">
              {slides[activeSlide].graphic}
            </div>

            {/* Slide Content */}
            <div className="space-y-2">
              <h3 className="text-xl font-bold font-display text-white">
                {slides[activeSlide].title}
              </h3>
              <p className="text-xs text-ink-300 font-sans leading-relaxed">
                {slides[activeSlide].subtitle}
              </p>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2 pt-4">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx ? 'w-8 bg-teal-400' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
