from fastapi import APIRouter, HTTPException
from .models import UserData, DietPlan
from .ai_engine import recommend_diet
from .database import save_diet_plan

router = APIRouter()

@router.post("/recommend", response_model=DietPlan)
async def get_recommendation(user: UserData):
    try:
        # 1. Generate Plan via AI Engine
        plan = recommend_diet(user)
        
        # 2. Save to Database (Async/Background task in real app, sync here for simplicity)
        save_diet_plan(user.dict(), plan.dict())
        
        return plan
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/health")
async def health_check():
    return {"status": "ok"}
