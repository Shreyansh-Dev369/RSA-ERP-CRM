from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from typing import Optional
from app.db.session import get_db
from app.models.domain import FeeInvoice, PaymentRecord, Student
from app.services.audit import log_action

router = APIRouter()

class PaymentRequest(BaseModel):
    invoice_id: str
    cadet_id: str
    amount: str
    payment_mode: Optional[str] = "HDFC EMI Gateway"

@router.get("/fees")
async def get_fees(cadet_id: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(FeeInvoice)
    if cadet_id:
        query = query.where(FeeInvoice.cadet_id == cadet_id)
    result = await db.execute(query)
    return result.scalars().all()

@router.get("/invoices/{invoice_id}")
async def get_invoice(invoice_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(FeeInvoice).where(FeeInvoice.id == invoice_id))
    inv = result.scalars().first()
    if not inv:
        raise HTTPException(status_code=404, detail="Invoice not found")
    return inv

@router.post("/payments")
async def record_payment(req: PaymentRequest, db: AsyncSession = Depends(get_db)):
    # 1. Record payment
    payment = PaymentRecord(
        id=f"PAY-{DateNow()}",
        invoice_id=req.invoice_id,
        cadet_id=req.cadet_id,
        amount=req.amount,
        payment_mode=req.payment_mode
    )
    db.add(payment)

    # 2. Update Invoice Status
    result = await db.execute(select(FeeInvoice).where(FeeInvoice.id == req.invoice_id))
    inv = result.scalars().first()
    if inv:
        inv.status = "Paid"

    # 3. Update Student fee status
    stu_res = await db.execute(select(Student).where(Student.id == req.cadet_id))
    stu = stu_res.scalars().first()
    if stu:
        stu.fee_status = "Paid"

    await db.commit()

    # 4. Auto log to audit service
    await log_action(db, f"Recorded Payment {req.amount} for Invoice {req.invoice_id} ({req.cadet_id})")

    return {"status": "success", "invoice_id": req.invoice_id, "amount": req.amount}

def DateNow():
    import time
    return int(time.time())
