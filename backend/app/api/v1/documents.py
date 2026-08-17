from fastapi import APIRouter, Depends, File, UploadFile, Form
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Optional
import os
import time
from app.db.session import get_db
from app.models.domain import DocumentRecord
from app.services.audit import log_action

router = APIRouter()

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "..", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.get("/documents")
async def get_documents(category: Optional[str] = None, owner: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(DocumentRecord)
    if category:
        query = query.where(DocumentRecord.category == category)
    if owner:
        query = query.where(DocumentRecord.owner == owner)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/documents/upload")
async def upload_document(
    name: str = Form("unnamed.pdf"),
    category: str = Form("student"),
    owner: str = Form("CAD-1001"),
    file: UploadFile = File(None),
    db: AsyncSession = Depends(get_db)
):
    doc_id = f"DOC-{int(time.time()) % 10000}"
    saved_filename = f"{doc_id}_{name}"
    file_path = f"uploads/{saved_filename}"

    if file:
        full_path = os.path.join(UPLOAD_DIR, saved_filename)
        contents = await file.read()
        with open(full_path, "wb") as f:
            f.write(contents)

    doc = DocumentRecord(
        id=doc_id,
        name=name,
        category=category,
        owner=owner,
        status="Verified",
        file_path=file_path,
        date="2026-08-17"
    )
    db.add(doc)
    await db.commit()

    await log_action(db, f"Uploaded Document '{name}' for {owner}")
    return doc
