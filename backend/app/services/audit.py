from sqlalchemy.ext.asyncio import AsyncSession
from app.models.domain import AuditLogRecord

async def log_action(db: AsyncSession, action: str, actor: str = "Arjun Verma (Ops Director)"):
    record = AuditLogRecord(action=action, actor=actor)
    db.add(record)
    await db.commit()
