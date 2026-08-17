from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from typing import Optional
from app.db.session import get_db
from app.models.domain import NotificationRecord

router = APIRouter()

class CreateNotificationRequest(BaseModel):
    recipient: str
    text: str
    channel: Optional[str] = "In-App"

@router.get("/notifications")
async def get_notifications(recipient: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(NotificationRecord)
    if recipient:
        query = query.where(NotificationRecord.recipient == recipient)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/notifications")
async def send_notification(req: CreateNotificationRequest, db: AsyncSession = Depends(get_db)):
    safe_text = req.text.encode('ascii', errors='ignore').decode('ascii')
    print(f"[STUB DISPATCH] Would send via {req.channel} to {req.recipient}: '{safe_text}'")

    notif = NotificationRecord(
        recipient=req.recipient,
        text=req.text,
        channel=req.channel,
        status="Unread",
        time="Just now"
    )
    db.add(notif)
    await db.commit()
    return {"id": notif.id, "recipient": notif.recipient, "text": notif.text, "channel": notif.channel, "status": notif.status, "time": notif.time}

@router.patch("/notifications/{notif_id}/read")
async def mark_notification_read(notif_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(NotificationRecord).where(NotificationRecord.id == notif_id))
    notif = result.scalars().first()
    if notif:
        notif.status = "Read"
        await db.commit()
        return {"id": notif.id, "status": notif.status}
    raise HTTPException(status_code=404, detail="Notification not found")
