from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.db.session import get_db
from app.models.domain import AuditLogRecord

router = APIRouter()

@router.get("/audit")
async def get_audit_logs(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(AuditLogRecord).order_by(AuditLogRecord.id.desc()))
    logs = result.scalars().all()
    return logs
