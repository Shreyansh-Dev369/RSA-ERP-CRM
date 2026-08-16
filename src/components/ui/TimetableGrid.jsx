import React from 'react';
import { Clock, User, Compass } from 'lucide-react';
import { Badge } from './Badge';

export const TimetableGrid = ({
  days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  timeSlots = ['08:00 - 10:00', '10:15 - 12:15', '13:00 - 15:00', '15:15 - 17:15'],
  schedule = {
    'Monday_08:00 - 10:00': { subject: 'Aerodynamics II', code: 'AERO-201', instructor: 'Capt. R. Sharma', type: 'Theory', module: 'teacher', room: 'Hangar A3' },
    'Monday_13:00 - 15:00': { subject: 'Flight Sim (ALSIM AL250)', code: 'SIM-04', instructor: 'Capt. S. Mehta', type: 'Simulator', module: 'student', room: 'Sim Bay 2' },
    'Tuesday_10:15 - 12:15': { subject: 'Aviation Meteorology', code: 'MET-102', instructor: 'Dr. V. Rao', type: 'Theory', module: 'erp', room: 'Hall B' },
    'Wednesday_08:00 - 10:00': { subject: 'Instrument Flying CPL', code: 'IFR-301', instructor: 'Capt. R. Sharma', type: 'Flight', module: 'attendance', room: 'Airfield Runway 1' },
    'Thursday_15:15 - 17:15': { subject: 'Air Navigation & GPS', code: 'NAV-402', instructor: 'Cmdr. A. Paul', type: 'Theory', module: 'crm', room: 'Lab 4' },
    'Friday_10:15 - 12:15': { subject: 'Cabin Crew Safety Procedures', code: 'CCS-101', instructor: 'Inst. M. Patel', type: 'Practical', module: 'hrms', room: 'Mock Cabin' },
  }
}) => {
  return (
    <div className="w-full bg-white rounded-2xl border border-ink-900/10 shadow-flat-card overflow-hidden">
      <div className="p-4 border-b border-ink-900/10 bg-paper-tint flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-teal-500" />
          <h3 className="text-base font-bold font-display text-ink-900">Weekly Flight & Class Timetable</h3>
        </div>
        <Badge module="admin">Batch CPL-2026-A</Badge>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-ink-900/5 text-xs font-semibold text-ink-500 uppercase tracking-wider border-b border-ink-900/10">
              <th className="px-4 py-3 border-r border-ink-900/10 w-32 font-mono">Time Slot</th>
              {days.map((day) => (
                <th key={day} className="px-4 py-3 text-center border-r border-ink-900/10 last:border-r-0">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-900/10 text-sm font-inter">
            {timeSlots.map((slot) => (
              <tr key={slot}>
                <td className="px-4 py-4 border-r border-ink-900/10 bg-paper-tint text-xs font-mono font-semibold text-ink-700 whitespace-nowrap flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-teal-500" />
                  <span>{slot}</span>
                </td>

                {days.map((day) => {
                  const key = `${day}_${slot}`;
                  const item = schedule[key];

                  return (
                    <td key={day} className="p-2 border-r border-ink-900/10 last:border-r-0 align-top h-28">
                      {item ? (
                        <div className="flat-card p-2.5 h-full flex flex-col justify-between hover:scale-[1.02] transition-transform">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[11px] font-mono font-bold text-teal-700 uppercase">
                                {item.code}
                              </span>
                              <Badge module={item.module} size="sm">{item.type}</Badge>
                            </div>
                            <h4 className="text-xs font-bold text-ink-900 line-clamp-1">{item.subject}</h4>
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-1 border-t border-ink-900/5 text-[11px] font-mono text-ink-500">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3 text-ink-400" />
                              <span className="truncate max-w-[80px]">{item.instructor}</span>
                            </span>
                            <span className="text-ink-700 font-semibold">{item.room}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full rounded-xl border border-dashed border-ink-900/10 bg-paper-tint/30 flex items-center justify-center text-ink-300 text-xs font-mono">
                          -- Free --
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
