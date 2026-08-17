from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Optional
from app.db.session import get_db
from app.models.domain import ScheduleSlot

router = APIRouter()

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
