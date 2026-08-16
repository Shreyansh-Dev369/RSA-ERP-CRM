import React, { useState } from 'react';
import { UserCheck, Calendar, BookOpen, Check, X, Clock, UploadCloud, Users, ChevronRight, FileText } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { FileUpload } from '../ui/FileUpload';

/**
 * 13. Teacher Dashboard + Today's Schedule
 */
export const TeacherDashboardScreen = ({ onTakeAttendanceClick }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="teacher" size="sm">INSTRUCTOR DECK</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900">Welcome, Capt. Ryan Sharma</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Today is Sunday, Aug 16, 2026. You have 3 scheduled simulator and ground theory sessions.</p>
        </div>
        <Button variant="primary" size="sm" icon={UserCheck} accentColor="#7C5CFC" onClick={onTakeAttendanceClick}>
          Take Fast Attendance
        </Button>
      </div>

      {/* Today's Schedule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { time: '08:00 - 10:00 AM', subject: 'Aerodynamics II', type: 'Theory Class', room: 'Hangar A3', cadets: 28, module: 'teacher' },
          { time: '10:30 - 12:30 PM', subject: 'ALSIM AL250 Flight Sim', type: 'Simulator', room: 'Sim Bay 2', cadets: 4, module: 'attendance' },
          { time: '02:00 - 04:00 PM', subject: 'Instrument Flying CPL', type: 'Practical', room: 'Runway 1', cadets: 2, module: 'student' },
        ].map((item, idx) => (
          <Card key={idx} variant="flat" moduleAccent={item.module} className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-ink-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-teal-500" /> {item.time}
              </span>
              <Badge module={item.module} size="sm">{item.type}</Badge>
            </div>
            <h3 className="text-base font-bold text-ink-900">{item.subject}</h3>
            <div className="flex items-center justify-between text-xs font-mono text-ink-500 pt-2 border-t border-ink-900/5">
              <span>Location: {item.room}</span>
              <span className="text-ink-900 font-bold">{item.cadets} Cadets</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

/**
 * 14. Teacher — Take Attendance Screen (Fast Bulk-Mark UI with large touch targets for tablet/phone)
 */
export const TakeAttendanceScreen = () => {
  const [roster, setRoster] = useState([
    { id: 'RSA-089', name: 'Ethan Hunt', status: 'present' },
    { id: 'RSA-012', name: 'Sophia Chen', status: 'present' },
    { id: 'RSA-044', name: 'Marcus Vance', status: 'absent' },
    { id: 'RSA-092', name: 'Amara Patel', status: 'present' },
    { id: 'RSA-065', name: 'Lucas Scott', status: 'late' },
  ]);

  const toggleStatus = (id, newStatus) => {
    setRoster(roster.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  const presentCount = roster.filter(r => r.status === 'present').length;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="attendance" size="sm font-bold">TOUCH TABLET UI</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900">Classroom Bulk Attendance</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Session: Aerodynamics II (Hangar A3) | Total: {roster.length} Cadets</p>
        </div>
        <Button variant="primary" size="sm" icon={Check}>Submit & Sync Logs</Button>
      </div>

      {/* Summary Banner */}
      <div className="flat-card p-4 flex items-center justify-between bg-paper-tint border-teal-500/20">
        <div className="text-xs font-mono">
          <span className="text-ink-500">Present Rate: </span>
          <span className="text-teal-700 font-bold text-sm">{(presentCount / roster.length * 100).toFixed(0)}%</span>
          <span className="text-ink-500 ml-2">({presentCount}/{roster.length})</span>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => setRoster(roster.map(r => ({ ...r, status: 'present' })))}>
            Mark All Present
          </Button>
        </div>
      </div>

      {/* Roster Cards with Large Touch Targets */}
      <div className="space-y-3">
        {roster.map((student) => (
          <div key={student.id} className="flat-card p-4 flex items-center justify-between gap-4 border border-ink-900/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-ink-900/5 font-mono text-ink-700 text-xs font-bold flex items-center justify-center">
                {student.id.slice(-3)}
              </div>
              <div>
                <h4 className="text-sm font-bold text-ink-900">{student.name}</h4>
                <span className="text-xs font-mono text-ink-500">{student.id}</span>
              </div>
            </div>

            {/* Touch Action Buttons (NO GREEN) */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleStatus(student.id, 'present')}
                className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
                  student.status === 'present'
                    ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20 scale-105'
                    : 'bg-paper-tint text-ink-500 border border-ink-900/10 hover:border-teal-500/40'
                }`}
              >
                PRESENT
              </button>

              <button
                onClick={() => toggleStatus(student.id, 'late')}
                className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
                  student.status === 'late'
                    ? 'bg-amber-500 text-ink-950 shadow-lg shadow-amber-500/20 scale-105'
                    : 'bg-paper-tint text-ink-500 border border-ink-900/10 hover:border-amber-500/40'
                }`}
              >
                LATE
              </button>

              <button
                onClick={() => toggleStatus(student.id, 'absent')}
                className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
                  student.status === 'absent'
                    ? 'bg-module-alert text-white shadow-lg shadow-module-alert/20 scale-105'
                    : 'bg-paper-tint text-ink-500 border border-ink-900/10 hover:border-module-alert/40'
                }`}
              >
                ABSENT
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 15. Assignments & Study Material Screen
 */
export const AssignmentsScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-ink-900">Assignments & Study Material</h2>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Publish syllabus documents, flight manuals, and online quizzes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card variant="flat" className="p-5">
            <FileUpload label="Publish New Study Material (PDF, PPT)" />
          </Card>
        </div>

        <Card variant="flat" className="p-5 space-y-3">
          <h3 className="text-base font-bold font-display text-ink-900">Active Course Materials</h3>
          {[
            { name: 'CPL Aerodynamics Manual v4.pdf', size: '14.2 MB', date: 'Aug 10' },
            { name: 'Instrument Rating Checklist.pdf', size: '3.8 MB', date: 'Aug 12' },
          ].map((doc, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-paper-tint border border-ink-900/5 flex items-center justify-between text-xs font-mono">
              <span className="font-medium text-ink-900 truncate max-w-[180px]">{doc.name}</span>
              <span className="text-ink-500">{doc.size}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};
