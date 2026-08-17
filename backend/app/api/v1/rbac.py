from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from pydantic import BaseModel
from typing import List
from app.db.session import get_db
from app.models.domain import RBACRole
from app.services.audit import log_action

router = APIRouter()

class RBACRoleUpdate(BaseModel):
    role_id: str
    role_name: str
    crm_access: bool
    finance_access: bool
    sim_logs_access: bool
    academics_access: bool
    admin_access: bool

@router.get("/roles/matrix")
async def get_rbac_matrix(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(RBACRole))
    roles = result.scalars().all()
    if not roles:
        # Default fallback matrix
        return [
          {"role_id": "admin", "role_name": "Ops Director / Super Admin", "crm_access": True, "finance_access": True, "sim_logs_access": True, "academics_access": True, "admin_access": True},
          {"role_id": "teacher", "role_name": "Flight & Sim Instructor", "crm_access": False, "finance_access": False, "sim_logs_access": True, "academics_access": True, "admin_access": False},
          {"role_id": "student", "role_name": "Cadet Pilot", "crm_access": False, "finance_access": True, "sim_logs_access": False, "academics_access": True, "admin_access": False},
        ]
    return roles

@router.patch("/roles/matrix")
async def update_rbac_matrix(req: RBACRoleUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(RBACRole).where(RBACRole.role_id == req.role_id))
    role = result.scalars().first()
    if not role:
        role = RBACRole(role_id=req.role_id, role_name=req.role_name)
        db.add(role)
    
    role.crm_access = req.crm_access
    role.finance_access = req.finance_access
    role.sim_logs_access = req.sim_logs_access
    role.academics_access = req.academics_access
    role.admin_access = req.admin_access

    await db.commit()
    await log_action(db, f"Updated RBAC Permissions for Role '{req.role_name}'")
    return role
