from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, Text
from sqlalchemy.sql import func
from app.db.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, default="admin")
    name = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Student(Base):
    __tablename__ = "students"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    program = Column(String, nullable=False)
    hours_logged = Column(String, default="0:00")
    status = Column(String, default="Current")
    fees_paid = Column(String, default="₹0")
    medical = Column(String, default="Class 1 Valid")
    fee_status = Column(String, default="Paid")
    avatar_initials = Column(String, default="AM")
    joined_date = Column(String, nullable=False)

class Instructor(Base):
    __tablename__ = "instructors"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    rating = Column(String, nullable=False)
    hours = Column(String, nullable=False)
    location = Column(String, nullable=False)
    assigned_bay = Column(String, nullable=False)
    status = Column(String, default="On Duty")
    utilization_rate = Column(Integer, default=85)

class Staff(Base):
    __tablename__ = "staff"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    department = Column(String, nullable=False)
    designation = Column(String, nullable=False)

class Lead(Base):
    __tablename__ = "leads"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    location = Column(String, nullable=False)
    program_interest = Column(String, nullable=False)
    stage = Column(String, default="New Lead")
    source = Column(String, default="Website Inquiry")
    counselor = Column(String, default="Meera Iyer")

class ScheduleSlot(Base):
    __tablename__ = "schedule_slots"

    id = Column(String, primary_key=True, index=True)
    day = Column(String, nullable=False)
    time = Column(String, nullable=False)
    title = Column(String, nullable=False)
    bay = Column(String, nullable=False)
    student_id = Column(String, nullable=False)
    student_name = Column(String, nullable=False)
    instructor_id = Column(String, nullable=False)
    instructor_name = Column(String, nullable=False)
    status = Column(String, default="Confirmed")

class AttendanceRecord(Base):
    __tablename__ = "attendance_records"

    id = Column(Integer, primary_key=True, autoincrement=True)
    cadet_id = Column(String, nullable=False, index=True)
    subject = Column(String, nullable=False)
    status = Column(String, nullable=False) # present | absent | late
    date = Column(String, nullable=False)

class FeeInvoice(Base):
    __tablename__ = "fee_invoices"

    id = Column(String, primary_key=True, index=True)
    cadet_id = Column(String, nullable=False, index=True)
    description = Column(String, nullable=False)
    amount = Column(String, nullable=False)
    status = Column(String, default="Paid")
    due_date = Column(String, nullable=False)

class PaymentRecord(Base):
    __tablename__ = "payments"

    id = Column(String, primary_key=True, index=True)
    invoice_id = Column(String, nullable=False, index=True)
    cadet_id = Column(String, nullable=False, index=True)
    amount = Column(String, nullable=False)
    payment_mode = Column(String, default="HDFC EMI Gateway")
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

class TaskItem(Base):
    __tablename__ = "tasks"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)
    priority = Column(String, default="Medium")
    status = Column(String, default="To Do")
    assigned_to = Column(String, nullable=False)
    due_date = Column(String, nullable=False)

class DocumentRecord(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False) # student | instructor | admin
    owner = Column(String, nullable=False)
    status = Column(String, default="Verified")
    file_path = Column(String, default="")
    date = Column(String, nullable=False)

class NotificationRecord(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, autoincrement=True)
    recipient = Column(String, nullable=False, index=True)
    text = Column(String, nullable=False)
    channel = Column(String, default="In-App")
    status = Column(String, default="Unread")
    time = Column(String, default="Just now")

class RBACRole(Base):
    __tablename__ = "rbac_matrix"

    role_id = Column(String, primary_key=True)
    role_name = Column(String, nullable=False)
    crm_access = Column(Boolean, default=True)
    finance_access = Column(Boolean, default=False)
    sim_logs_access = Column(Boolean, default=True)
    academics_access = Column(Boolean, default=True)
    admin_access = Column(Boolean, default=False)

class AuditLogRecord(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    action = Column(String, nullable=False)
    actor = Column(String, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
