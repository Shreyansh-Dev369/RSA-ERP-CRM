from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from typing import Optional
from app.db.session import get_db
from app.models.domain import AttendanceRecord

router = APIRouter()

class MarkAttendanceRequest(BaseModel):
    cadet_id: str
    subject: str
    status: str
    date: str

@router.get("/attendance")
async def get_attendance(cadet_id: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(AttendanceRecord)
    if cadet_id:
        query = query.where(AttendanceRecord.cadet_id == cadet_id)
    
    result = await db.execute(query)
    records = result.scalars().all()
    return records

@router.post("/attendance")
async def mark_attendance(req: MarkAttendanceRequest, db: AsyncSession = Depends(get_db)):
    record = AttendanceRecord(cadet_id=req.cadet_id, subject=req.subject, status=req.status, date=req.date)
    db.add(record)
    await db.commit()
    return {"status": "success", "record": {"cadet_id": req.cadet_id, "status": req.status}}
