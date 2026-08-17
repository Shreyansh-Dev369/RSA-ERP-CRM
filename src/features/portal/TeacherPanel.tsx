import React, { useState } from 'react';
import { LayoutDashboard, CalendarDays, UserCheck, BookOpen, FileUp, Activity, BarChart2, MessageSquare, Bell, Award, Sun, Moon, LogOut, Download, Send } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { TiltCard } from '../../components/motion/TiltCard';
import { Reveal } from '../../components/motion/Reveal';
import { fetchStudents, fetchInstructors, useSchedule, postAttendance } from '../../lib/api/client';
import { sound } from '../../lib/sound';

interface TeacherPanelProps {
  dark: boolean;
  setDark: (dark: boolean) => void;
  onLogout: () => void;
  onSwitchRole: (role: 'admin' | 'teacher' | 'student') => void;
}

export function TeacherPanel({ dark, setDark, onLogout, onSwitchRole }: TeacherPanelProps) {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const teacher = seedInstructors[0];

  const [attendance, setAttendance] = useState<{ [key: string]: 'present' | 'absent' | 'late' }>({
    'CAD-1001': 'present',
    'CAD-1002': 'present',
    'CAD-1003': 'absent',
    'CAD-1004': 'present',
    'CAD-1005': 'late',
  });

  const [logStudent, setLogStudent] = useState('Aarav Mehta (CAD-1001)');
  const [logDuration, setLogDuration] = useState('2.5');
  const [logSuccess, setLogSuccess] = useState(false);

  const [chatText, setChatText] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Cadet Aarav Mehta', text: 'Capt. Vikram, requesting clarification on VOR navigation intercept angles.', time: '10:15 AM' },
    { id: 2, sender: 'Capt. Vikram Singh', text: 'Review Chapter 4 radial tracking before our 14:00 sim slot today.', time: '10:20 AM' },
  ]);

  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Revised A320 Sim Emergency Checklist', batch: 'CPL Batch 2026-A', date: '16 Aug 2026', body: 'All cadets must review the updated engine failure procedure before tomorrow checkride.' },
    { id: 2, title: 'RTR(A) Oral Mock Examinations', batch: 'All Batches', date: '14 Aug 2026', body: 'Mock oral sessions scheduled in Briefing Room B from 15:00.' },
  ]);
  const [newAnnoTitle, setNewAnnoTitle] = useState('');
  const [newAnnoBody, setNewAnnoBody] = useState('');

  const [assignments] = useState([
    { id: 'ASN-101', title: 'Navigation Flight Planning Chart', batch: 'CPL Block 04', due: '20 Aug 2026', submissions: 14, total: 18 },
    { id: 'ASN-102', title: 'A320 Systems Emergency Checklist', batch: 'Type Rating A320', due: '22 Aug 2026', submissions: 8, total: 10 },
  ]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'schedule', label: "Today's Schedule", icon: CalendarDays },
    { id: 'attendance', label: 'Take Attendance', icon: UserCheck },
    { id: 'assignments', label: 'Assignments & Tasks', icon: BookOpen },
    { id: 'study', label: 'Study Material', icon: FileUp },
    { id: 'simlog', label: 'Flight/Simulator Log', icon: Activity },
    { id: 'progress', label: 'Student Progress', icon: BarChart2 },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: '2' },
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'reports', label: 'Performance Reports', icon: Award },
  ];

  const handleAttendanceToggle = (cadetId: string) => {
    sound.play('click');
    setAttendance((prev) => ({
      ...prev,
      [cadetId]: prev[cadetId] === 'present' ? 'absent' : prev[cadetId] === 'absent' ? 'late' : 'present',
    }));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText) return;
    sound.play('chime');
    setMessages([...messages, { id: Date.now(), sender: 'Capt. Vikram Singh', text: chatText, time: 'Just now' }]);
    setChatText('');
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnoTitle) return;
    sound.play('chime');
    setAnnouncements([
      { id: Date.now(), title: newAnnoTitle, batch: 'CPL Batch 2026-A', date: 'Today', body: newAnnoBody },
      ...announcements,
    ]);
    setNewAnnoTitle('');
    setNewAnnoBody('');
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">TEACHER COMMAND / MUMBAI HQ</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Welcome back, {teacher.name}.</h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <TiltCard accentColor="gold" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Classes & Sim Slots Today</span>
                  <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white mt-2">4 Slots</div>
                  <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold mt-1 block">A320 Sim Bay 01 Active</span>
                </TiltCard>

                <TiltCard accentColor="violet" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Students To Mark Present</span>
                  <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white mt-2">12 Cadets</div>
                  <span className="font-mono text-xs text-violet-700 dark:text-violet-400 font-bold mt-1 block">CPL Flight Block 04</span>
                </TiltCard>

                <TiltCard accentColor="amber" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Pending Assignments To Grade</span>
                  <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white mt-2">6 Submissions</div>
                  <span className="font-mono text-xs text-amber-700 dark:text-amber-400 font-bold mt-1 block">Navigation Paper III</span>
                </TiltCard>

                <TiltCard accentColor="emerald" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Instructor Utilization Rate</span>
                  <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white mt-2">{teacher.utilizationRate}%</div>
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold mt-1 block">92h / 100h Monthly Target</span>
                </TiltCard>
              </div>
            </div>
          </Reveal>
        );

      case 'schedule':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">AGENDA / SHARED SCHEDULE MODEL</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Instructor Session Agenda</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-xl shadow-md">
                <div className="flex flex-col gap-3 font-body text-xs font-bold">
                  {sharedScheduleData
                    .filter((s) => s.instructorId === teacher.id)
                    .map((s) => (
                      <div key={s.id} className="p-4 rounded-2xl bg-white dark:bg-navy-950 border border-slate-300 dark:border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-amber-800 dark:text-gold-400 text-sm">{s.time}</span>
                          <div>
                            <div className="text-slate-950 dark:text-white text-sm">{s.title}</div>
                            <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">{s.bay} · Cadet: {s.studentName}</div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full font-mono text-[10px] ${
                          s.status === 'Active' ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                        }`}>
                          {s.status}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </Reveal>
        );

      case 'attendance':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">ACADEMICS / MARK ATTENDANCE</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Take Batch Attendance</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-violet-500/40 bg-violet-500/10 dark:bg-navy-900/90 backdrop-blur-xl shadow-md">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-violet-500/30 font-mono text-xs font-bold text-slate-950 dark:text-white">
                  <span>BATCH: CPL FLIGHT BLOCK 04</span>
                  <span>DATE: 16 AUG 2026</span>
                </div>

                <div className="flex flex-col gap-3 font-body text-xs font-bold">
                  {seedCadets.slice(0, 5).map((cadet) => {
                    const status = attendance[cadet.id] || 'present';
                    return (
                      <div key={cadet.id} className="p-3.5 rounded-2xl bg-white dark:bg-navy-950 border border-slate-300 dark:border-white/10 flex items-center justify-between">
                        <div>
                          <div className="text-slate-950 dark:text-white">{cadet.name} ({cadet.id})</div>
                          <div className="font-mono text-[10px] text-slate-600 dark:text-slate-400">{cadet.program}</div>
                        </div>

                        <button
                          onClick={() => handleAttendanceToggle(cadet.id)}
                          className={`px-4 py-2 rounded-xl font-mono text-xs uppercase font-bold transition-all ${
                            status === 'present' ? 'bg-emerald-500 text-slate-950' : status === 'absent' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-slate-950'
                          }`}
                        >
                          {status}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => {
                    sound.play('chime');
                    alert('Attendance saved! Shared model updated for S.4 Student Attendance % calculation.');
                  }}
                  className="w-full mt-6 py-3.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold text-xs shadow-md"
                >
                  Save & Synchronize Attendance
                </button>
              </div>
            </div>
          </Reveal>
        );

      case 'assignments':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">ACADEMICS / ASSIGNMENTS</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Batch Assignments & Tasks</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {assignments.map((asn) => (
                  <TiltCard key={asn.id} accentColor="gold" className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-amber-800 dark:text-gold-400 font-bold mb-2">
                        <span>{asn.id}</span>
                        <span>Due: {asn.due}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{asn.title}</h3>
                      <p className="font-mono text-xs text-slate-600 dark:text-slate-400 mt-1 font-bold">Target Batch: {asn.batch}</p>

                      <div className="mt-4 pt-3 border-t border-amber-900/10 dark:border-white/10">
                        <div className="flex justify-between font-mono text-xs font-bold mb-1">
                          <span>Submission Progress</span>
                          <span>{asn.submissions} / {asn.total} Cadets ({Math.round((asn.submissions / asn.total) * 100)}%)</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-navy-950 overflow-hidden">
                          <div className="h-full bg-amber-500" style={{ width: `${(asn.submissions / asn.total) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </Reveal>
        );

      case 'study':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">RESOURCES / STUDY MATERIAL</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Instructor Uploaded Course Material</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: 'DGCA Navigation Formulas Deck.pdf', batch: 'CPL Block 04', date: '12 Aug 2026' },
                  { name: 'A320 Memory Items & Procedures.pdf', batch: 'Type Rating A320', date: '10 Aug 2026' },
                  { name: 'RTR(A) Radio Telephony Phraseology.pdf', batch: 'All Batches', date: '05 Aug 2026' },
                ].map((doc, i) => (
                  <TiltCard key={i} accentColor="violet" className="p-6 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-xs text-violet-700 dark:text-violet-400 font-bold">MATERIAL #{i + 1}</span>
                      <h3 className="font-display font-bold text-base text-slate-950 dark:text-white mt-1">{doc.name}</h3>
                      <p className="font-mono text-xs text-slate-600 dark:text-slate-400 mt-1 font-bold">Batch: {doc.batch}</p>
                    </div>
                    <button className="mt-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-navy-950 font-mono text-xs font-bold flex items-center justify-center gap-2">
                      <Download className="w-4 h-4 text-amber-700" /> Download Document
                    </button>
                  </TiltCard>
                ))}
              </div>
            </div>
          </Reveal>
        );

      case 'simlog':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">LOGS / FLIGHT & SIMULATOR</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Log Practical Training Session</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-md max-w-xl">
                <form onSubmit={(e) => { e.preventDefault(); sound.play('chime'); setLogSuccess(true); setTimeout(() => setLogSuccess(false), 2500); }} className="flex flex-col gap-4 font-body text-xs font-bold">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-slate-700 dark:text-slate-300">Select Cadet</label>
                    <select
                      value={logStudent}
                      onChange={(e) => setLogStudent(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white text-xs font-bold"
                    >
                      <option value="Aarav Mehta (CAD-1001)">Aarav Mehta (CAD-1001)</option>
                      <option value="Zoya Khan (CAD-1002)">Zoya Khan (CAD-1002)</option>
                      <option value="Dev Malhotra (CAD-1003)">Dev Malhotra (CAD-1003)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-slate-700 dark:text-slate-300">Session Hours (Logged)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={logDuration}
                      onChange={(e) => setLogDuration(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white font-mono text-base font-bold"
                    />
                  </div>

                  <button type="submit" className="w-full py-3.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold text-xs mt-2">
                    Commit Session To Cadet Logbook
                  </button>

                  {logSuccess && (
                    <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500 text-emerald-800 dark:text-emerald-300 text-center font-mono">
                      ✓ Logged {logDuration}h for {logStudent}! Incremented Cadet Logbook.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </Reveal>
        );

      case 'progress':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">ANALYTICS / CADET PROGRESS</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Student Performance Trend Cards</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-body text-xs font-bold">
                {seedCadets.slice(0, 3).map((cadet) => (
                  <TiltCard key={cadet.id} accentColor="gold" className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center font-mono text-xs text-amber-800 dark:text-gold-400 mb-2">
                        <span>{cadet.id}</span>
                        <span>{cadet.program}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{cadet.name}</h3>

                      <div className="mt-4 flex flex-col gap-2">
                        <div className="flex justify-between">
                          <span>Attendance Rate:</span>
                          <span className="text-emerald-700 font-mono">95.2%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Assignment Completion:</span>
                          <span className="text-amber-700 font-mono">100%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Logged Sim Hours:</span>
                          <span className="text-sky-700 font-mono">{cadet.hoursLogged} hrs</span>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </Reveal>
        );

      case 'messages':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">COMMUNICATIONS / MESSAGES</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Cadet & Staff Message Threads</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-md max-w-2xl font-body text-xs font-bold">
                <div className="flex flex-col gap-3 mb-4 max-h-64 overflow-y-auto">
                  {messages.map((m) => (
                    <div key={m.id} className={`p-3.5 rounded-2xl ${m.sender === 'Capt. Vikram Singh' ? 'bg-amber-500/20 text-slate-950 dark:text-white ml-auto max-w-xs' : 'bg-slate-100 dark:bg-navy-950 text-slate-950 dark:text-white mr-auto max-w-xs'}`}>
                      <div className="font-mono text-[10px] text-amber-800 dark:text-gold-400">{m.sender} · {m.time}</div>
                      <div className="mt-1">{m.text}</div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-slate-200 dark:border-white/10 pt-4">
                  <input
                    type="text"
                    value={chatText}
                    onChange={(e) => setChatText(e.target.value)}
                    placeholder="Type message to cadet..."
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white text-xs font-bold"
                  />
                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold flex items-center gap-1.5">
                    <Send className="w-4 h-4" /> Send
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        );

      case 'announcements':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">BROADCAST / ANNOUNCEMENTS</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Batch Announcement Board</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-md max-w-xl">
                <form onSubmit={handlePostAnnouncement} className="flex flex-col gap-3 font-body text-xs font-bold mb-6">
                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">Post Broadcast Announcement</h3>
                  <input
                    type="text"
                    value={newAnnoTitle}
                    onChange={(e) => setNewAnnoTitle(e.target.value)}
                    placeholder="Announcement Title..."
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white text-xs font-bold"
                  />
                  <textarea
                    value={newAnnoBody}
                    onChange={(e) => setNewAnnoBody(e.target.value)}
                    placeholder="Announcement Body..."
                    rows={2}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white text-xs font-bold"
                  />
                  <button type="submit" className="py-3 rounded-xl bg-amber-500 text-slate-950 font-bold">
                    Broadcast To Batch
                  </button>
                </form>

                <div className="flex flex-col gap-3">
                  {announcements.map((a) => (
                    <div key={a.id} className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 font-body text-xs font-bold">
                      <div className="flex justify-between font-mono text-[10px] text-amber-800 dark:text-gold-400">
                        <span>{a.batch}</span>
                        <span>{a.date}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white mt-1">{a.title}</h4>
                      <p className="text-slate-700 dark:text-slate-300 mt-1 font-normal">{a.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        );

      case 'reports':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">REPORTS / PERFORMANCE</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Instructor Performance Report</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-md max-w-2xl font-body text-xs font-bold">
                <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">{teacher.name}</h3>
                    <p className="font-mono text-xs text-amber-800 dark:text-gold-400">{teacher.id} · Chief Flight Simulator Examiner</p>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-2xl font-bold text-emerald-700">92.0%</div>
                    <div className="text-[10px] text-slate-500">Utilization Rate</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-navy-950 text-center">
                    <span className="font-mono text-lg text-amber-800 dark:text-gold-400 font-bold">920 hrs</span>
                    <span className="block text-[10px] text-slate-500">Total Sim Hours Logged</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-navy-950 text-center">
                    <span className="font-mono text-lg text-emerald-700 font-bold">4.9 / 5.0</span>
                    <span className="block text-[10px] text-slate-500">Cadet Rating Score</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-navy-950 text-center col-span-2 sm:col-span-1">
                    <span className="font-mono text-lg text-sky-700 font-bold">A320 / B737</span>
                    <span className="block text-[10px] text-slate-500">Sim Bay Endorsement</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#EAE0CC] text-slate-950 dark:bg-[#0A0F1F] dark:text-white select-none transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 border-r-2 border-[#C4B196] bg-[#DFD2B7]/90 dark:bg-navy-950/80 backdrop-blur-xl p-4 flex flex-col justify-between">
        <div>
          <BrandMark size={32} subtitle="TEACHER PANEL" />

          <div className="mt-4 p-2 rounded-xl bg-[#FAF4E8] dark:bg-navy-900 border border-[#C4B196] flex items-center justify-between font-mono text-[10px] font-bold">
            <span className="text-amber-800 dark:text-gold-400">PREVIEW AS:</span>
            <button onClick={() => onSwitchRole('admin')} className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white underline">Admin</button>
            <button onClick={() => onSwitchRole('student')} className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white underline">Student</button>
          </div>

          <nav className="mt-6 flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    sound.play('tick');
                    setCurrentTab(item.id);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-body text-xs font-bold transition-all ${
                    isActive ? 'bg-amber-500/20 border-2 border-amber-500 text-slate-950 dark:text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-800 dark:text-gold-400' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-[#C4B196] dark:border-white/10 flex items-center justify-between">
          <div className="font-mono text-xs font-bold truncate">
            <div>{teacher.name}</div>
            <div className="text-[10px] text-slate-500">Chief Sim Instructor</div>
          </div>
          <button onClick={onLogout} className="text-slate-500 hover:text-rose-500"><LogOut className="w-4 h-4" /></button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-6 border-b-2 border-[#C4B196] dark:border-white/10 bg-[#DFD2B7]/90 dark:bg-navy-950/60 backdrop-blur-md flex items-center justify-end gap-4">
          <button onClick={() => setDark(!dark)} className="p-2 rounded-xl bg-[#FAF4E8] dark:bg-navy-900 border border-[#C4B196]">
            {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-700" />}
          </button>
        </header>

        <main className="flex-1 p-8 max-w-6xl w-full mx-auto">{renderContent()}</main>
      </div>
    </div>
  );
}
