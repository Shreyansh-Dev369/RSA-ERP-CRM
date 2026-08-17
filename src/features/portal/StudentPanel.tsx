import React, { useState } from 'react';
import { LayoutDashboard, User, CreditCard, CalendarCheck, CircleDollarSign, BookOpen, FileText, Bell, CalendarDays, LifeBuoy, Sun, Moon, LogOut, Download, Upload } from 'lucide-react';
import { BrandMark } from '../../components/ui/BrandMark';
import { TiltCard } from '../../components/motion/TiltCard';
import { Reveal } from '../../components/motion/Reveal';
import { DigitalIdCard } from './DigitalIdCard';
import { fetchStudents, useSchedule, fetchFees, postNotification } from '../../lib/api/client';
import { sound } from '../../lib/sound';

interface StudentPanelProps {
  dark: boolean;
  setDark: (dark: boolean) => void;
  onLogout: () => void;
  onSwitchRole: (role: 'admin' | 'teacher' | 'student') => void;
}

export function StudentPanel({ dark, setDark, onLogout, onSwitchRole }: StudentPanelProps) {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const cadet = seedCadets[0];

  const myAttendanceRecords = initialAttendanceRecords.filter((r) => r.cadetId === cadet.id);
  const presentCount = myAttendanceRecords.filter((r) => r.status === 'present').length;
  const computedAttendanceRate = myAttendanceRecords.length > 0
    ? Math.round((presentCount / myAttendanceRecords.length) * 100)
    : 95;

  const [tickets, setTickets] = useState([
    { id: 'TCK-501', subject: 'Sim Bay 01 Slot Reschedule Request', cat: 'Scheduling', status: 'In Progress', date: '2026-08-14' },
    { id: 'TCK-502', subject: 'HDFC Loan Disbursement Receipt Request', cat: 'Finance', status: 'Resolved', date: '2026-08-10' },
  ]);
  const [newSubject, setNewSubject] = useState('');
  const [newCat, setNewCat] = useState('Scheduling');

  const [notifications] = useState([
    { id: 1, text: 'Sim Bay 01 session confirmed for today 09:00 with Capt. Vikram', time: '10m ago', read: false },
    { id: 2, text: 'DGCA Navigation Paper III assignment uploaded by instructor', time: '2h ago', read: false },
    { id: 3, text: 'HDFC Credila EMI receipt for ₹84,000 issued', time: '1d ago', read: true },
  ]);

  const [assignments] = useState([
    { id: 'ASN-101', title: 'Navigation Flight Planning Chart', due: '20 Aug 2026', status: 'Assigned', file: null },
    { id: 'ASN-102', title: 'A320 Systems Emergency Checklist', due: '22 Aug 2026', status: 'Submitted', file: 'Aarav_Checklist.pdf' },
  ]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'idcard', label: 'Digital ID', icon: CreditCard },
    { id: 'attendance', label: 'Attendance %', icon: CalendarCheck },
    { id: 'fees', label: 'Fee Status & Receipts', icon: CircleDollarSign },
    { id: 'assignments', label: 'Assignments', icon: BookOpen },
    { id: 'study', label: 'Study Material', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: '2' },
    { id: 'timetable', label: 'Timetable', icon: CalendarDays },
    { id: 'support', label: 'Support Tickets', icon: LifeBuoy },
  ];

  const handleRaiseTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject) return;
    sound.play('chime');
    setTickets([
      { id: `TCK-${503 + tickets.length}`, subject: newSubject, cat: newCat, status: 'Open', date: '2026-08-16' },
      ...tickets,
    ]);
    setNewSubject('');
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">CADET DECK / MUMBAI HQ</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Welcome, Cadet {cadet.name}.</h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <TiltCard accentColor="emerald" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Personal Attendance</span>
                  <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white mt-2">{computedAttendanceRate}%</div>
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold mt-1 block">✓ Computed from T.3 Markings</span>
                </TiltCard>

                <TiltCard accentColor="gold" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Flight & Sim Hours</span>
                  <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white mt-2">{cadet.hoursLogged} hrs</div>
                  <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold mt-1 block">A320 Sim Bay 01 Verified</span>
                </TiltCard>

                <TiltCard accentColor="violet" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Next Fee Installment</span>
                  <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white mt-2">₹84,000</div>
                  <span className="font-mono text-xs text-violet-700 dark:text-violet-400 font-bold mt-1 block">Due 01 Sept 2026 (HDFC EMI)</span>
                </TiltCard>

                <TiltCard accentColor="sky" className="p-5">
                  <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">DGCA Medical Status</span>
                  <div className="font-mono text-xl font-bold text-slate-950 dark:text-white mt-2">{cadet.medical}</div>
                  <span className="font-mono text-xs text-sky-700 dark:text-sky-400 font-bold mt-1 block">Valid thru Dec 2026</span>
                </TiltCard>
              </div>
            </div>
          </Reveal>
        );

      case 'profile':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">CADET PROFILE</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Academic & Personal Profile</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-xl max-w-xl font-body text-xs font-bold">
                <div className="flex flex-col gap-3 text-slate-950 dark:text-white">
                  <div className="flex justify-between py-2 border-b border-slate-300 dark:border-white/10">
                    <span>Cadet ID:</span>
                    <span className="font-mono text-amber-800 dark:text-gold-400">{cadet.id}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-300 dark:border-white/10">
                    <span>Full Name:</span>
                    <span>{cadet.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-300 dark:border-white/10">
                    <span>Enrolled Program:</span>
                    <span className="text-sky-800 dark:text-sky-400">{cadet.program}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-300 dark:border-white/10">
                    <span>Training Location Hub:</span>
                    <span>{cadet.location} Wing</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span>Joined Date:</span>
                    <span className="font-mono">{cadet.joinedDate}</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        );

      case 'idcard':
        return <DigitalIdCard />;

      case 'attendance':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">ACADEMICS / COMPUTED ATTENDANCE MODEL</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Personal Attendance Breakdown</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-emerald-500/40 bg-white dark:bg-navy-900 shadow-md max-w-2xl font-body text-xs font-bold">
                <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">Overall Rate: {computedAttendanceRate}%</h3>
                    <p className="font-mono text-xs text-emerald-700">✓ Computed dynamically from Teacher (T.3) Marked State</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-6">
                  {[
                    { subject: 'Navigation & Meteorology', percent: 96, sessions: '24 / 25' },
                    { subject: 'Air Regulations & Airframes', percent: 94, sessions: '16 / 17' },
                    { subject: 'A320 Sim Emergency Sessions', percent: 100, sessions: '10 / 10' },
                  ].map((item, i) => (
                    <div key={i} className="p-3.5 rounded-2xl bg-slate-100 dark:bg-navy-950 flex flex-col gap-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-950 dark:text-white">{item.subject}</span>
                        <span className="font-mono text-amber-800 dark:text-gold-400">{item.percent}% ({item.sessions})</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-navy-900 overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${item.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        );

      case 'fees':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">FINANCE / LEDGER</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Fee Status & Downloadable Receipts</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-xl shadow-md font-body text-xs font-bold">
                <table className="w-full text-left">
                  <thead className="border-b border-slate-300 dark:border-white/10 font-mono text-slate-500">
                    <tr>
                      <th className="py-2">VOUCHER</th>
                      <th className="py-2">DESCRIPTION</th>
                      <th className="py-2">AMOUNT</th>
                      <th className="py-2">STATUS</th>
                      <th className="py-2 text-right">RECEIPT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                    {[
                      { id: 'INV-8801', desc: 'Admission Deposit & Ground School Kit', amt: '₹1,50,000', status: 'Paid', date: '2026-06-01' },
                      { id: 'INV-8802', desc: 'HDFC Credila EMI Flight Installment #1', amt: '₹84,000', status: 'Paid', date: '2026-07-01' },
                      { id: 'INV-8803', desc: 'HDFC Credila EMI Flight Installment #2', amt: '₹84,000', status: 'Due 01 Sep', date: '2026-09-01' },
                    ].map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 font-mono text-amber-800 dark:text-gold-400">{row.id}</td>
                        <td className="py-3 text-slate-950 dark:text-white">{row.desc}</td>
                        <td className="py-3 font-mono">{row.amt}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded font-mono text-[10px] ${row.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-800' : 'bg-amber-500/20 text-amber-800'}`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button className="px-3 py-1 rounded-lg border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-navy-950 font-mono text-[10px]">
                            Download PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">My Class Assignments</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-body text-xs font-bold">
                {assignments.map((asn) => (
                  <TiltCard key={asn.id} accentColor="gold" className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between font-mono text-xs text-amber-800 dark:text-gold-400 mb-1">
                        <span>{asn.id}</span>
                        <span>Due: {asn.due}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">{asn.title}</h3>
                      <div className="mt-3 flex items-center justify-between">
                        <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] ${asn.status === 'Submitted' ? 'bg-emerald-500/20 text-emerald-800' : 'bg-amber-500/20 text-amber-800'}`}>
                          {asn.status}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        sound.play('chime');
                        alert(`Uploading solution file for ${asn.title}`);
                      }}
                      className="mt-6 py-2.5 rounded-xl border border-amber-900/15 dark:border-white/10 bg-slate-100 dark:bg-navy-950 font-mono text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <Upload className="w-4 h-4 text-amber-700" /> Upload Solution PDF
                    </button>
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
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Batch Course Notes & Slides</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'DGCA Navigation Formulas Deck.pdf', size: '4.2 MB' },
                  { title: 'A320 Memory Items & Procedures.pdf', size: '8.1 MB' },
                  { title: 'RTR(A) Radio Telephony Phraseology.pdf', size: '2.5 MB' },
                ].map((doc, i) => (
                  <TiltCard key={i} accentColor="sky" className="p-6 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-xs text-sky-700 font-bold">COURSE FILE #{i + 1}</span>
                      <h3 className="font-display font-bold text-base text-slate-950 dark:text-white mt-1">{doc.title}</h3>
                      <p className="font-mono text-xs text-slate-500 mt-1 font-bold">File Size: {doc.size}</p>
                    </div>
                    <button className="mt-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-navy-950 font-mono text-xs font-bold flex items-center justify-center gap-2">
                      <Download className="w-4 h-4 text-amber-700" /> Download PDF
                    </button>
                  </TiltCard>
                ))}
              </div>
            </div>
          </Reveal>
        );

      case 'notifications':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">NOTIFICATIONS / ALERTS</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Personal Notification Feed</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-md max-w-xl font-body text-xs font-bold">
                <div className="flex flex-col gap-3">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-4 rounded-2xl bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/5 flex flex-col gap-1">
                      <div className="flex justify-between font-mono text-[10px] text-amber-800 dark:text-gold-400">
                        <span>ALERT #{n.id}</span>
                        <span>{n.time}</span>
                      </div>
                      <div className="text-slate-950 dark:text-white">{n.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        );

      case 'timetable':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">TIMETABLE / SHARED SCHEDULE MODEL</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Personal Weekly Timetable</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-xl shadow-md font-body text-xs font-bold">
                <div className="flex flex-col gap-3">
                  {sharedScheduleData
                    .filter((item) => item.studentId === cadet.id)
                    .map((item) => (
                      <div key={item.id} className="p-4 rounded-2xl bg-white dark:bg-navy-950 border border-slate-300 dark:border-white/10 flex justify-between items-center">
                        <div>
                          <span className="font-mono text-amber-800 dark:text-gold-400 text-xs">{item.day} · {item.time}</span>
                          <div className="text-slate-950 dark:text-white text-sm mt-0.5">{item.title}</div>
                          <div className="font-mono text-[10px] text-slate-500">{item.bay} · Instructor: {item.instructorName}</div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-800 text-[10px] font-mono">Scheduled</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </Reveal>
        );

      case 'support':
        return (
          <Reveal>
            <div className="flex flex-col gap-6 select-none">
              <div>
                <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">SUPPORT / CADET HELPDESK</span>
                <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Support Tickets & Requests</h1>
              </div>

              <div className="p-6 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-navy-900 shadow-md max-w-xl">
                <form onSubmit={handleRaiseTicket} className="flex flex-col gap-4 font-body text-xs font-bold">
                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">Raise New Support Ticket</h3>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-slate-700 dark:text-slate-300">Category</label>
                    <select
                      value={newCat}
                      onChange={(e) => setNewCat(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white text-xs font-bold"
                    >
                      <option value="Scheduling">Scheduling & Sim Slots</option>
                      <option value="Finance">Finance & Loan EMI</option>
                      <option value="Medical">DGCA Medical Assessment</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-slate-700 dark:text-slate-300">Ticket Subject</label>
                    <input
                      type="text"
                      value={newSubject}
                      onChange={(e) => setNewSubject(e.target.value)}
                      placeholder="Describe your issue..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white text-xs font-bold"
                    />
                  </div>

                  <button type="submit" className="w-full py-3.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-bold text-xs">
                    Submit Support Ticket
                  </button>
                </form>
              </div>

              <div className="p-6 rounded-3xl border-2 border-[#C4B196] dark:border-white/10 bg-[#FAF4E8] dark:bg-navy-900/60 backdrop-blur-xl max-w-xl font-body text-xs font-bold">
                <h4 className="font-display text-base font-bold text-slate-950 dark:text-white mb-3">Your Open & Past Tickets</h4>
                <div className="flex flex-col gap-3">
                  {tickets.map((t) => (
                    <div key={t.id} className="p-3.5 rounded-2xl bg-white dark:bg-navy-950 border border-slate-300 dark:border-white/10 flex items-center justify-between">
                      <div>
                        <div className="font-mono text-[10px] text-amber-800 dark:text-gold-400">{t.id} · {t.cat}</div>
                        <div className="text-slate-950 dark:text-white mt-0.5">{t.subject}</div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-lg font-mono text-[10px] ${
                        t.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-800' : 'bg-amber-500/20 text-amber-800'
                      }`}>
                        {t.status}
                      </span>
                    </div>
                  ))}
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
          <BrandMark size={32} subtitle="STUDENT PANEL" />

          <div className="mt-4 p-2 rounded-xl bg-[#FAF4E8] dark:bg-navy-900 border border-[#C4B196] flex items-center justify-between font-mono text-[10px] font-bold">
            <span className="text-amber-800 dark:text-gold-400">PREVIEW AS:</span>
            <button onClick={() => onSwitchRole('admin')} className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white underline">Admin</button>
            <button onClick={() => onSwitchRole('teacher')} className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white underline">Teacher</button>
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
            <div>{cadet.name}</div>
            <div className="text-[10px] text-slate-500">{cadet.id}</div>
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
