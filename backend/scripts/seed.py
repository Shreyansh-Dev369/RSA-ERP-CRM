import asyncio
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from app.core.config import settings
from app.core.security import get_password_hash
from app.db.session import Base
from app.models.domain import User, Student, Instructor, Lead, ScheduleSlot, AttendanceRecord, FeeInvoice, PaymentRecord, TaskItem, DocumentRecord, NotificationRecord, RBACRole, AuditLogRecord

engine = create_async_engine(settings.DATABASE_URL, echo=False)
AsyncSessionLocal = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

async def seed_database():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        # 1. Users
        hashed_pwd = get_password_hash("password123")
        users = [
            User(id="USR-101", email="director@rsaos.app", password_hash=hashed_pwd, role="admin", name="Arjun Verma (Ops Director)"),
            User(id="USR-102", email="vikram.singh@rsaos.app", password_hash=hashed_pwd, role="teacher", name="Capt. Vikram Singh (Chief Sim Instructor)"),
            User(id="USR-103", email="aarav.mehta@rsaos.app", password_hash=hashed_pwd, role="student", name="Aarav Mehta (Cadet Pilot)"),
        ]
        session.add_all(users)

        # 2. 50 Cadets
        locations = ['Mumbai', 'Ahmedabad', 'Bengaluru', 'Delhi', 'International']
        courses = ['CPL Flight Training', 'PPL Ground School', 'DGCA Ground Classes', 'ATPL Theory Block', 'A320 Type Rating', 'B737 Type Rating']

        students = [
            Student(id='CAD-1001', name='Aarav Mehta', location='Mumbai', program='CPL Flight Training', hours_logged='184:30', status='Current', fees_paid='₹32,50,000', medical='Class 1 Valid', fee_status='Paid', avatar_initials='AM', joined_date='2025-09-15'),
            Student(id='CAD-1002', name='Zoya Khan', location='Ahmedabad', program='A320 Type Rating', hours_logged='240:15', status='Current', fees_paid='₹18,00,000', medical='Class 1 Valid', fee_status='Partial (Loan EMI)', avatar_initials='ZK', joined_date='2025-10-01'),
            Student(id='CAD-1003', name='Dev Malhotra', location='Delhi', program='DGCA Ground Classes', hours_logged='45:00', status='Review Needed', fees_paid='₹3,50,000', medical='Class 2 Valid', fee_status='Overdue', avatar_initials='DM', joined_date='2026-01-10'),
            Student(id='CAD-1004', name='Meera Iyer', location='Bengaluru', program='Cadet Pilot Program', hours_logged='120:45', status='Current', fees_paid='₹28,00,000', medical='Class 1 Valid', fee_status='Paid', avatar_initials='MI', joined_date='2025-11-20'),
            Student(id='CAD-1005', name='Neil Dsouza', location='Mumbai', program='B737 Type Rating', hours_logged='210:00', status='Graduated', fees_paid='₹22,00,000', medical='Class 1 Valid', fee_status='Paid', avatar_initials='ND', joined_date='2025-08-05'),
        ]

        for i in range(45):
            students.append(
                Student(
                    id=f"CAD-{1006 + i}",
                    name=f"Cadet Pilot {i + 6}",
                    location=locations[i % len(locations)],
                    program=courses[i % len(courses)],
                    hours_logged=f"{100 + i * 2}:00",
                    status="Current",
                    fees_paid="₹15,00,000",
                    medical="Class 1 Valid",
                    fee_status="Paid",
                    avatar_initials="CP",
                    joined_date="2025-11-12"
                )
            )
        session.add_all(students)

        # 3. Instructors
        instructors = [
            Instructor(id='INS-201', name='Capt. Vikram Singh', rating='CPL / IR Chief Examiner', hours='5,420 hrs', location='Mumbai', assigned_bay='A320 Sim Bay 01', status='On Duty', utilization_rate=92),
            Instructor(id='INS-202', name='Capt. Ananya Sen', rating='Chief Ground Instructor (Meteorology)', hours='3,850 hrs', location='Ahmedabad', assigned_bay='Classroom 3A', status='On Duty', utilization_rate=88),
            Instructor(id='INS-203', name='Capt. Rajesh Kumar', rating='B737 Senior Type Rating Instructor', hours='6,100 hrs', location='Delhi', assigned_bay='B737 Sim Bay 02', status='Standby', utilization_rate=78),
        ]
        for i in range(12):
            instructors.append(
                Instructor(
                    id=f"INS-{204 + i}",
                    name=f"Capt. Instructor {i + 4}",
                    rating="Sim Check Pilot",
                    hours=f"{3000 + i * 200} hrs",
                    location=locations[i % len(locations)],
                    assigned_bay=f"Sim Bay 0{(i % 4) + 1}",
                    status="On Duty",
                    utilization_rate=85
                )
            )
        session.add_all(instructors)

        # 4. Leads
        leads = [
            Lead(id='LEAD-901', name='Rohan Sharma', email='rohan.s@gmail.com', phone='+91 98201 44321', location='Mumbai', program_interest='CPL Flight Training', stage='New Lead', source='Website Inquiry', counselor='Meera Iyer'),
            Lead(id='LEAD-902', name='Ananya Deshmukh', email='ananya.d@gmail.com', phone='+91 98334 11290', location='Ahmedabad', program_interest='A320 Type Rating', stage='Contacted', source='Walk-in Hub', counselor='Siddharth Roy'),
            Lead(id='LEAD-903', name='Karan Johar', email='karan.j@gmail.com', phone='+91 98112 33445', location='Delhi', program_interest='Cadet Pilot Program', stage='Counseling', source='Meta Ads', counselor='Meera Iyer'),
        ]
        for i in range(32):
            leads.append(
                Lead(
                    id=f"LEAD-{904 + i}",
                    name=f"Lead Prospect {i + 4}",
                    email=f"lead{i}@rsaos.app",
                    phone=f"+91 98200 {10000 + i}",
                    location=locations[i % len(locations)],
                    program_interest=courses[i % len(courses)],
                    stage=['New Lead', 'Contacted', 'Counseling', 'Documents', 'Fee Paid', 'Enrolled'][i % 6],
                    source='Website Inquiry',
                    counselor='Meera Iyer'
                )
            )
        session.add_all(leads)

        # 5. Shared Schedule
        slots = [
            ScheduleSlot(id='SCH-101', day='MONDAY', time='09:00 - 11:00', title='A320 Sim Emergency Procedures', bay='A320 Sim Bay 01', student_id='CAD-1001', student_name='Aarav Mehta', instructor_id='INS-201', instructor_name='Capt. Vikram Singh', status='Active'),
            ScheduleSlot(id='SCH-102', day='TUESDAY', time='11:30 - 13:00', title='DGCA Navigation Lecture', bay='Classroom 3A', student_id='CAD-1001', student_name='Aarav Mehta', instructor_id='INS-201', instructor_name='Capt. Vikram Singh', status='Upcoming'),
            ScheduleSlot(id='SCH-103', day='WEDNESDAY', time='14:00 - 16:00', title='Instrument Rating (IR) Checkride', bay='A320 Sim Bay 01', student_id='CAD-1002', student_name='Zoya Khan', instructor_id='INS-201', instructor_name='Capt. Vikram Singh', status='Confirmed'),
            ScheduleSlot(id='SCH-104', day='THURSDAY', time='16:30 - 18:00', title='Multi-Engine Briefing Session', bay='Briefing Room B', student_id='CAD-1005', student_name='Neil Dsouza', instructor_id='INS-201', instructor_name='Capt. Vikram Singh', status='Confirmed'),
        ]
        session.add_all(slots)

        # 6. Shared Attendance
        attendance = [
            AttendanceRecord(cadet_id='CAD-1001', subject='Navigation & Meteorology', status='present', date='2026-08-16'),
            AttendanceRecord(cadet_id='CAD-1001', subject='Navigation & Meteorology', status='present', date='2026-08-15'),
            AttendanceRecord(cadet_id='CAD-1001', subject='Air Regulations & Airframes', status='present', date='2026-08-14'),
            AttendanceRecord(cadet_id='CAD-1001', subject='Air Regulations & Airframes', status='absent', date='2026-08-13'),
            AttendanceRecord(cadet_id='CAD-1001', subject='A320 Sim Emergency Sessions', status='present', date='2026-08-12'),
        ]
        session.add_all(attendance)

        # 7. Fee Invoices & Payments
        invoices = [
            FeeInvoice(id='INV-8801', cadet_id='CAD-1001', description='Admission Deposit & Ground School Kit', amount='₹1,50,000', status='Paid', due_date='2026-06-01'),
            FeeInvoice(id='INV-8802', cadet_id='CAD-1001', description='HDFC Credila EMI Flight Installment #1', amount='₹84,000', status='Paid', due_date='2026-07-01'),
            FeeInvoice(id='INV-8803', cadet_id='CAD-1001', description='HDFC Credila EMI Flight Installment #2', amount='₹84,000', status='Due 01 Sep', due_date='2026-09-01'),
            FeeInvoice(id='INV-8804', cadet_id='CAD-1002', description='A320 Type Rating Deposit', amount='₹5,00,000', status='Paid', due_date='2026-07-15'),
            FeeInvoice(id='INV-8805', cadet_id='CAD-1003', description='DGCA Ground Classes Term Fee', amount='₹3,50,000', status='Overdue', due_date='2026-08-01'),
        ]
        session.add_all(invoices)

        payments = [
            PaymentRecord(id='PAY-7001', invoice_id='INV-8801', cadet_id='CAD-1001', amount='₹1,50,000', payment_mode='HDFC NetBanking'),
            PaymentRecord(id='PAY-7002', invoice_id='INV-8802', cadet_id='CAD-1001', amount='₹84,000', payment_mode='HDFC Credila EMI'),
        ]
        session.add_all(payments)

        # 8. 15-20 Tasks
        staff_names = ['Meera Iyer', 'Capt. Vikram Singh', 'Siddharth Roy', 'Rohan Varma', 'Ananya Sen']
        tasks = []
        for i in range(16):
            tasks.append(
                TaskItem(
                    id=f"TSK-10{i + 1}",
                    title=f"Academy Task #{i + 1}: Verify DGCA Logbook & Medical File",
                    priority=['High', 'Medium', 'Low'][i % 3],
                    status=['To Do', 'In Progress', 'Done'][i % 3],
                    assigned_to=staff_names[i % len(staff_names)],
                    due_date="2026-08-25"
                )
            )
        session.add_all(tasks)

        # 9. Documents
        docs = [
            DocumentRecord(id='DOC-101', name='Class 1 DGCA Medical Assessment.pdf', category='student', owner='CAD-1001', status='Verified', date='2026-08-10'),
            DocumentRecord(id='DOC-102', name='Commercial Pilot License (CPL) Logbook.pdf', category='student', owner='CAD-1002', status='Verified', date='2026-08-12'),
            DocumentRecord(id='DOC-103', name='DGCA Navigation Formulas Deck.pdf', category='instructor', owner='Capt. Vikram Singh', status='Verified', date='2026-08-05'),
        ]
        session.add_all(docs)

        # 10. Notifications
        notifications = [
            NotificationRecord(recipient='CAD-1001', text='Sim Bay 01 session confirmed for today 09:00 with Capt. Vikram', channel='In-App', status='Unread', time='10m ago'),
            NotificationRecord(recipient='CAD-1001', text='DGCA Navigation Paper III assignment uploaded by instructor', channel='In-App', status='Unread', time='2h ago'),
        ]
        session.add_all(notifications)

        # 11. RBAC Matrix Defaults
        rbac_roles = [
            RBACRole(role_id='admin', role_name='Ops Director / Super Admin', crm_access=True, finance_access=True, sim_logs_access=True, academics_access=True, admin_access=True),
            RBACRole(role_id='teacher', role_name='Flight & Sim Instructor', crm_access=False, finance_access=False, sim_logs_access=True, academics_access=True, admin_access=False),
            RBACRole(role_id='student', role_name='Cadet Pilot', crm_access=False, finance_access=True, sim_logs_access=False, academics_access=True, admin_access=False),
        ]
        session.add_all(rbac_roles)

        # 12. Audit Logs
        audit_logs = [
            AuditLogRecord(action="Seeded Complete RSA OS Database", actor="System Seed Script"),
        ]
        session.add_all(audit_logs)

        await session.commit()
        print("[OK] Database successfully seeded with 50 students, 15 instructors, 35 leads, schedule, attendance, invoices, tasks, documents, notifications, RBAC, and audit logs!")

if __name__ == "__main__":
    asyncio.run(seed_database())
