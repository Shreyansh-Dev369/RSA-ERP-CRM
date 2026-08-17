import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { GraduationCap, Clock, CircleDollarSign, TrendingUp, Plus, ChevronRight, Activity, ArrowUpRight } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';
import { MagneticButton } from '../../components/motion/MagneticButton';
import { fetchStudents } from '../../lib/api/client';

interface DashboardProps {
  onQuickAction: (actionId: string) => void;
  onNavigate: (tab: string) => void;
}

export function Dashboard({ onQuickAction, onNavigate }: DashboardProps) {
  const chartData = [
    { month: 'MAR', intake: 24, revenue: 12.4 },
    { month: 'APR', intake: 31, revenue: 14.8 },
    { month: 'MAY', intake: 28, revenue: 13.9 },
    { month: 'JUN', intake: 39, revenue: 16.2 },
    { month: 'JUL', intake: 45, revenue: 17.5 },
    { month: 'AUG', intake: 52, revenue: 18.6 },
  ];

  const donutData = [
    { name: 'CPL Flight Block', value: 40, color: '#8B7CF6' },
    { name: 'A320/B737 Type Rating', value: 25, color: '#F0B429' },
    { name: 'DGCA Ground Classes', value: 20, color: '#3FA9F5' },
    { name: 'Cadet Pilot Program', value: 15, color: '#F4436C' },
  ];

  const recentRegistrations = seedCadets.slice(0, 5);

  const activities = [
    { title: 'Loan EMI Payment Recorded', desc: 'Meera Iyer · ₹84,000 received via HDFC Loan Partner', tag: 'FINANCE', time: '10m' },
    { title: 'A320 Sim Bay 01 Reserved', desc: 'Aarav Mehta · 14:00 - 16:00 (Mumbai HQ)', tag: 'SCHEDULING', time: '25m' },
    { title: 'Class 1 Medical Verified', desc: 'Zoya Khan · DGCA Renewal cleared', tag: 'CADETS', time: '1h' },
    { title: 'New Lead Counseling Brief', desc: 'Dev Malhotra · Delhi open house enquiry', tag: 'CRM', time: '2h' },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-800 dark:text-gold-400 font-bold tracking-widest uppercase">OVERVIEW / MUMBAI HQ & WINGS</span>
          <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Good afternoon, Captain Arjun.</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton
            onClick={() => onQuickAction('action-cadet')}
            className="px-4 py-2.5 rounded-xl bg-amber-600 dark:bg-gold-400 text-white dark:text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(240,180,41,0.3)]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Cadet</span>
          </MagneticButton>

          <button
            onClick={() => onQuickAction('action-payment')}
            className="px-4 py-2.5 rounded-xl border-2 border-[#10B981] dark:border-emerald-500/40 bg-[#D1FAE5] dark:bg-emerald-950/40 hover:bg-[#A7F3D0] dark:hover:bg-emerald-900/60 text-slate-950 dark:text-white font-display font-bold text-xs transition-colors flex items-center gap-2 shadow-sm"
          >
            <CircleDollarSign className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
            <span>Record Payment</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row with Vivid Color Fills & Glowing Borders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <TiltCard accentColor="violet" className="p-5">
          <div className="flex justify-between items-start mb-3">
            <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Active Cadets</span>
            <div className="p-2 rounded-lg bg-violet-500/20 text-violet-900 dark:text-violet-400 border border-violet-500/40">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white">50</div>
          <div className="flex items-center gap-1 font-mono text-xs text-emerald-800 dark:text-emerald-400 font-bold mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" /> +12.4% vs last month
          </div>
        </TiltCard>

        <TiltCard accentColor="gold" className="p-5">
          <div className="flex justify-between items-start mb-3">
            <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Flight & Sim Hours</span>
            <div className="p-2 rounded-lg bg-amber-500/20 dark:bg-gold-400/20 text-amber-900 dark:text-gold-400 border border-amber-500/40 dark:border-gold-400/40">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white">4,820.5</div>
          <div className="flex items-center gap-1 font-mono text-xs text-emerald-800 dark:text-emerald-400 font-bold mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" /> +8.2% vs last month
          </div>
        </TiltCard>

        <TiltCard accentColor="emerald" className="p-5">
          <div className="flex justify-between items-start mb-3">
            <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">Monthly Collections</span>
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-900 dark:text-emerald-400 border border-emerald-500/40">
              <CircleDollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white">₹1.86 Cr</div>
          <div className="flex items-center gap-1 font-mono text-xs text-emerald-800 dark:text-emerald-400 font-bold mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" /> +18.6% vs last month
          </div>
        </TiltCard>

        <TiltCard accentColor="rose" className="p-5">
          <div className="flex justify-between items-start mb-3">
            <span className="font-body text-xs text-slate-800 dark:text-slate-400 font-bold">CRM Conversion</span>
            <div className="p-2 rounded-lg bg-rose-500/20 text-rose-900 dark:text-rose-400 border border-rose-500/40">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="font-mono text-3xl font-bold text-slate-950 dark:text-white">31.8%</div>
          <div className="flex items-center gap-1 font-mono text-xs text-emerald-800 dark:text-emerald-400 font-bold mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" /> +4.1% vs last month
          </div>
        </TiltCard>
      </div>

      {/* Chart Grid with Distinct Pastel Container Fills */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-6 rounded-3xl border-2 border-[#0EA5E9] dark:border-sky-400/40 bg-[#E0F2FE] dark:bg-[#0A1828]/90 backdrop-blur-xl shadow-md">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="font-mono text-[10px] text-sky-800 dark:text-sky-400 font-bold uppercase tracking-widest">TELEMETRY INTAKE</span>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">Cadet Intake vs Revenue Growth</h3>
            </div>
            <span className="font-mono text-xs px-3 py-1 rounded-lg border-2 border-[#0EA5E9]/50 dark:border-sky-400/30 bg-[#BAE6FD] dark:bg-navy-950 text-sky-950 dark:text-sky-300 font-bold">
              Last 6 Months
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIntake" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#0EA5E9" fontSize={11} tickLine={false} fontWeight="bold" />
                <YAxis stroke="#0EA5E9" fontSize={11} tickLine={false} fontWeight="bold" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0A1828', borderColor: '#0EA5E9', borderRadius: '12px', color: '#FFF' }}
                />
                <Area type="monotone" dataKey="intake" stroke="#0EA5E9" strokeWidth={3} fillOpacity={1} fill="url(#colorIntake)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 p-6 rounded-3xl border-2 border-[#F59E0B] dark:border-amber-500/40 bg-[#FEF3C7] dark:bg-[#241708]/90 backdrop-blur-xl flex flex-col justify-between shadow-md">
          <div>
            <span className="font-mono text-[10px] text-amber-800 dark:text-gold-400 font-bold uppercase tracking-widest">PROGRAM SHARE</span>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-4">Active Program Intake</h3>

            <div className="h-44 flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={donutData} innerRadius={50} outerRadius={70} paddingAngle={4} dataKey="value">
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-xl font-bold text-slate-950 dark:text-white">50</span>
                <span className="font-mono text-[10px] text-slate-700 dark:text-slate-400 uppercase font-bold">Cadets</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            {donutData.map((d) => (
              <div key={d.name} className="flex items-center gap-2 font-mono text-[11px] text-slate-950 dark:text-slate-200 font-bold">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span>{d.name}: {d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed & Recent Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-6 rounded-3xl border-2 border-[#10B981] dark:border-emerald-500/40 bg-[#D1FAE5] dark:bg-[#0A2118]/90 backdrop-blur-xl shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">Recent Cadet Enrolments</h3>
            <button
              onClick={() => onNavigate('students')}
              className="font-mono text-xs text-emerald-800 dark:text-emerald-400 flex items-center gap-1 hover:underline font-bold"
            >
              View Roster <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-body text-xs">
              <thead className="border-b-2 border-[#10B981]/50 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-300 font-mono">
                <tr>
                  <th className="py-3 px-2">CADET</th>
                  <th className="py-3 px-2">WING / HUB</th>
                  <th className="py-3 px-2">PROGRAM</th>
                  <th className="py-3 px-2">STATUS</th>
                  <th className="py-3 px-2 text-right">FEES PAID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#10B981]/30 dark:divide-white/10">
                {recentRegistrations.map((c) => (
                  <tr key={c.id} className="hover:bg-emerald-500/20 dark:hover:bg-white/5 transition-colors">
                    <td className="py-3 px-2 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-600/25 dark:bg-emerald-400/20 text-emerald-950 dark:text-emerald-300 font-mono font-bold flex items-center justify-center text-[10px]">
                        {c.avatarInitials}
                      </div>
                      <div>
                        <div className="font-bold text-slate-950 dark:text-white">{c.name}</div>
                        <div className="font-mono text-[10px] text-slate-700 dark:text-slate-400 font-bold">{c.id}</div>
                      </div>
                    </td>
                    <td className="py-3 px-2 font-mono text-sky-800 dark:text-sky-400 font-bold">{c.location}</td>
                    <td className="py-3 px-2 text-slate-950 dark:text-slate-200 font-bold">{c.program}</td>
                    <td className="py-3 px-2">
                      <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                        c.status === 'Current' ? 'bg-emerald-500/30 text-emerald-950 dark:text-emerald-300 border border-emerald-600/50' : 'bg-amber-500/30 text-amber-950 dark:text-amber-300 border border-amber-600/50'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right font-mono font-bold text-emerald-900 dark:text-emerald-300">{c.feesPaid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 p-6 rounded-3xl border-2 border-[#8B5CF6] dark:border-violet-500/40 bg-[#EDE9FE] dark:bg-[#16122B]/90 backdrop-blur-xl shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">Live Operations Feed</h3>
            <Activity className="w-4 h-4 text-violet-700 dark:text-violet-400 animate-pulse" />
          </div>

          <div className="flex flex-col gap-3">
            {activities.map((a) => (
              <div key={a.title} className="p-3 rounded-xl bg-[#DDD6FE]/70 dark:bg-navy-950/70 border border-[#8B5CF6]/30 dark:border-white/5 flex items-start justify-between">
                <div>
                  <span className="font-mono text-[9px] text-violet-950 dark:text-violet-300 px-1.5 py-0.5 rounded bg-violet-500/25 dark:bg-violet-400/20 font-bold uppercase">
                    {a.tag}
                  </span>
                  <h4 className="font-bold text-xs text-slate-950 dark:text-white mt-1">{a.title}</h4>
                  <p className="font-body text-[11px] text-slate-800 dark:text-slate-300 font-medium">{a.desc}</p>
                </div>
                <span className="font-mono text-[10px] text-slate-700 dark:text-slate-400 font-bold">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
