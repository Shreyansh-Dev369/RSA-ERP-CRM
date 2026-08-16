import React, { useState } from 'react';
import { UserCheck, Calendar, Check, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { FileUpload } from '../ui/FileUpload';
import { TiltCard, SuccessBurst } from '../../lib/motion';
import { sound } from '../../lib/sound';

export const TeacherDashboardScreen = ({ onTakeAttendanceClick }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge module="teacher" size="sm">INSTRUCTOR DECK</Badge>
            <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Welcome, Capt. Ryan Sharma</h2>
          </div>
          <p className="text-xs text-ink-500 font-sans mt-0.5">Today is Aug 16, 2026. You have 3 scheduled simulator and ground theory sessions.</p>
        </div>
        <Button variant="primary" size="sm" icon={UserCheck} accentColor="#7C5CFC" onClick={onTakeAttendanceClick}>
          Take Fast Attendance
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { time: '08:00 - 10:00 AM', subject: 'Aerodynamics II', type: 'Theory Class', room: 'Hangar A3', cadets: 28, module: 'teacher' },
          { time: '10:30 - 12:30 PM', subject: 'ALSIM AL250 Flight Sim', type: 'Simulator', room: 'Sim Bay 2', cadets: 4, module: 'attendance' },
        ].map((item, idx) => (
          <TiltCard key={idx} maxTilt={5}>
            <Card variant="flat" moduleAccent={item.module} className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-ink-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-teal-500" /> {item.time}
                </span>
                <Badge module={item.module} size="sm">{item.type}</Badge>
              </div>
              <h3 className="text-base font-bold text-ink-900 dark:text-white">{item.subject}</h3>
            </Card>
          </TiltCard>
        ))}
      </div>
    </div>
  );
};

export const TakeAttendanceScreen = () => {
  const [showBurst, setShowBurst] = useState(false);
  const [roster, setRoster] = useState([
    { id: 'RSA-089', name: 'Ethan Hunt', status: 'present' },
    { id: 'RSA-012', name: 'Sophia Chen', status: 'present' },
    { id: 'RSA-044', name: 'Marcus Vance', status: 'absent' },
  ]);

  const handleSubmitAttendance = () => {
    sound.playChime();
    setShowBurst(true);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto relative">
      <SuccessBurst active={showBurst} color="#06AED4" onComplete={() => setShowBurst(false)} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge module="attendance" size="sm font-bold">TOUCH TABLET UI</Badge>
          <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Classroom Bulk Attendance</h2>
        </div>
        <Button variant="primary" size="sm" icon={Check} onClick={handleSubmitAttendance}>Submit & Sync Logs</Button>
      </div>

      <div className="space-y-3">
        {roster.map((student) => (
          <div key={student.id} className="flat-card p-4 flex items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-ink-900 dark:text-white">{student.name}</h4>
              <span className="text-xs font-mono text-ink-500">{student.id}</span>
            </div>
            <Badge module={student.status === 'present' ? 'attendance' : 'alert'}>{student.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AssignmentsScreen = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold font-display text-ink-900 dark:text-white">Assignments & Study Material</h2>
    <Card variant="flat" className="p-5"><FileUpload label="Upload Flight Manual (PDF)" /></Card>
  </div>
);
