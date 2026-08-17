from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from typing import Optional
from app.db.session import get_db
from app.models.domain import TaskItem
from app.services.audit import log_action

router = APIRouter()

class CreateTaskRequest(BaseModel):
    title: str
    priority: Optional[str] = "Medium"
    assigned_to: str
    due_date: str

class UpdateTaskStatusRequest(BaseModel):
    status: str

@router.get("/tasks")
async def get_tasks(assigned_to: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    query = select(TaskItem)
    if assigned_to:
        query = query.where(TaskItem.assigned_to == assigned_to)
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/tasks")
async def create_task(req: CreateTaskRequest, db: AsyncSession = Depends(get_db)):
    import time
    task_id = f"TSK-{int(time.time()) % 10000}"
    task = TaskItem(
        id=task_id,
        title=req.title,
        priority=req.priority,
        status="To Do",
        assigned_to=req.assigned_to,
        due_date=req.due_date
    )
    db.add(task)
    await db.commit()

    await log_action(db, f"Created Task '{req.title}' assigned to {req.assigned_to}")
    return task

@router.patch("/tasks/{task_id}")
async def update_task_status(task_id: str, req: UpdateTaskStatusRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(TaskItem).where(TaskItem.id == task_id))
    task = result.scalars().first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    task.status = req.status
    await db.commit()

    await log_action(db, f"Updated Task {task_id} status to '{req.status}'")
    return task
