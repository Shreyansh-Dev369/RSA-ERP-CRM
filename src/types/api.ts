export interface ApiUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'teacher' | 'student' | 'counselor' | 'accounts' | 'hr';
}

export interface ApiStudent {
  id: string;
  name: string;
  location: string;
  program: string;
  hours_logged: string;
  status: string;
  fees_paid: string;
  medical: string;
  fee_status: string;
  avatar_initials: string;
  joined_date: string;
}

export interface ApiInstructor {
  id: string;
  name: string;
  rating: string;
  hours: string;
  location: string;
  assigned_bay: string;
  status: string;
  utilization_rate: number;
}

export interface ApiLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  program_interest: string;
  stage: string;
  source: string;
  counselor: string;
}

export interface ApiScheduleSlot {
  id: string;
  day: string;
  time: string;
  title: string;
  bay: string;
  student_id: string;
  student_name: string;
  instructor_id: string;
  instructor_name: string;
  status: string;
}

export interface ApiAttendanceRecord {
  id?: number;
  cadet_id: string;
  subject: string;
  status: 'present' | 'absent' | 'late';
  date: string;
}

export interface ApiFeeInvoice {
  id: string;
  cadet_id: string;
  description: string;
  amount: string;
  status: string;
  due_date: string;
}

export interface ApiTaskItem {
  id: string;
  title: string;
  priority: string;
  status: string;
  assigned_to: string;
  due_date: string;
}

export interface ApiDocumentRecord {
  id: string;
  name: string;
  category: string;
  owner: string;
  status: string;
  file_path?: string;
  date: string;
}

export interface ApiNotification {
  id?: number;
  recipient: string;
  text: string;
  channel: string;
  status: string;
  time: string;
}

export interface ApiRBACRole {
  role_id: string;
  role_name: string;
  crm_access: boolean;
  finance_access: boolean;
  sim_logs_access: boolean;
  academics_access: boolean;
  admin_access: boolean;
}

export interface ApiAuditLog {
  id: number;
  action: string;
  actor: string;
  timestamp: string;
}
