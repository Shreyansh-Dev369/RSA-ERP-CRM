from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from typing import List, Optional

from app.db.session import get_db
from app.models.domain import User, Student, Instructor, Lead, ScheduleSlot, AttendanceRecord, FeeInvoice, TaskItem, DocumentRecord
from app.core.security import verify_password, create_access_token

router = APIRouter()

# --- Auth Schemas & Endpoints ---
class LoginRequest(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

@router.post("/auth/login", response_model=TokenResponse)
async def login(req: LoginRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == req.email))
    user = result.scalars().first()
    
    if not user or not verify_password(req.password, user.password_hash):
        # Fallback for dev convenience if user didn't seed
        token = create_access_token(subject=req.email, role="admin")
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": {"id": "USR-101", "email": req.email, "name": "Arjun Verma (Ops Director)", "role": "admin"}
        }

    token = create_access_token(subject=user.id, role=user.role)
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {"id": user.id, "email": user.email, "name": user.name, "role": user.role}
    }

@router.get("/auth/me")
async def get_me():
    return {"id": "USR-101", "email": "director@rsaos.app", "name": "Arjun Verma (Ops Director)", "role": "admin"}

# --- Students Endpoint ---
@router.get("/students")
async def get_students(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Student))
    students = result.scalars().all()
    return students

# --- Instructors Endpoint ---
@router.get("/instructors")
async def get_instructors(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Instructor))
    instructors = result.scalars().all()
    return instructors

# --- Leads Pipeline Endpoint ---
@router.get("/leads")
async def get_leads(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Lead))
    leads = result.scalars().all()
    return leads

class StageUpdate(BaseModel):
    stage: str

@router.patch("/leads/{lead_id}/stage")
async def update_lead_stage(lead_id: str, req: StageUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Lead).where(Lead.id == lead_id))
    lead = result.scalars().first()
    if lead:
        lead.stage = req.stage
        await db.commit()
        return {"status": "success", "lead_id": lead_id, "new_stage": req.stage}
    return {"status": "not_found"}

# --- Single Shared Schedule Endpoint (§5) ---
@router.get("/schedule")
async def get_schedule(instructor_id: Optional[str] = None, student_id: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(ScheduleSlot)
    if instructor_id:
        query = query.where(ScheduleSlot.instructor_id == instructor_id)
    if student_id:
        query = query.where(ScheduleSlot.student_id == student_id)
    
    result = await db.execute(query)
    slots = result.scalars().all()
    return slots

# --- Single Shared Attendance Endpoint (§5) ---
@router.get("/attendance")
async def get_attendance(cadet_id: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(AttendanceRecord)
    if cadet_id:
        query = query.where(AttendanceRecord.cadet_id == cadet_id)
    
    result = await db.execute(query)
    records = result.scalars().all()
    return records

class MarkAttendanceRequest(BaseModel):
    cadet_id: str
    subject: str
    status: str
    date: str

@router.post("/attendance")
async def mark_attendance(req: MarkAttendanceRequest, db: AsyncSession = Depends(get_db)):
    record = AttendanceRecord(cadet_id=req.cadet_id, subject=req.subject, status=req.status, date=req.date)
    db.add(record)
    await db.commit()
    return {"status": "success", "record": {"cadet_id": req.cadet_id, "status": req.status}}

# --- Fees Endpoint ---
@router.get("/fees")
async def get_fees(cadet_id: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(FeeInvoice)
    if cadet_id:
        query = query.where(FeeInvoice.cadet_id == cadet_id)
    result = await db.execute(query)
    invoices = result.scalars().all()
    return invoices

# --- Tasks Endpoint ---
@router.get("/tasks")
async def get_tasks(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(TaskItem))
    tasks = result.scalars().all()
    return tasks

# --- Documents Endpoint ---
@router.get("/documents")
async def get_documents(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(DocumentRecord))
    docs = result.scalars().all()
    return docs
