export type Location = 'Mumbai' | 'Ahmedabad' | 'Bengaluru' | 'Delhi' | 'International';

export type CourseTrack =
  | 'CPL Flight Training'
  | 'PPL Ground School'
  | 'DGCA Ground Classes'
  | 'ATPL Theory Block'
  | 'A320 Type Rating'
  | 'B737 Type Rating'
  | 'ATR72 Type Rating'
  | 'Cadet Pilot Program';

export type MedicalStatus = 'Class 1 Valid' | 'Class 2 Valid' | 'Pending DGCA' | 'Renewal Due';

export type FeeStatus = 'Paid' | 'Partial (Loan EMI)' | 'Overdue' | 'Pending First Instalment';

export interface Cadet {
  id: string;
  name: string;
  location: Location;
  program: CourseTrack;
  hoursLogged: string;
  status: 'Current' | 'Review Needed' | 'Graduated' | 'On Hold';
  feesPaid: string;
  medical: MedicalStatus;
  feeStatus: FeeStatus;
  avatarInitials: string;
  joinedDate: string;
}

export interface Instructor {
  id: string;
  name: string;
  rating: string;
  hours: string;
  location: Location;
  assignedBay: string;
  status: 'On Duty' | 'Standby' | 'On Leave';
  utilizationRate: number;
}

export interface CrmLead {
  id: string;
  name: string;
  source: 'Website' | 'Referral' | 'Walk-in' | 'Instagram' | 'Education Fair';
  value: string;
  daysInStage: string;
  owner: string;
  phone: string;
  course: CourseTrack;
  location: Location;
  stage: 'New Lead' | 'Contacted' | 'Counseling' | 'Documents' | 'Fee Paid' | 'Enrolled' | 'Lost';
  nextFollowUp: string;
  notes: string;
}

export interface FinanceLedgerItem {
  id: string;
  cadetName: string;
  cadetId: string;
  amount: string;
  paymentMode: 'Bank Transfer' | 'Loan EMI Partner' | 'Razorpay' | 'Demand Draft';
  date: string;
  status: 'Completed' | 'Pending Bank Clearance' | 'Overdue';
}
