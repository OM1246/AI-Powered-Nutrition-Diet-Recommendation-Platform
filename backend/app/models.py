from pydantic import BaseModel
from typing import List, Optional

class UserData(BaseModel):
    age: int
    gender: str
    height: float  # cm
    weight: float  # kg
    activity: str  # sedentary, moderate, active
    preference: str  # veg, non-veg, vegan
    goal: str  # weight_loss, muscle_gain, maintenance
    conditions: Optional[List[str]] = []
    allergies: Optional[List[str]] = []

class FoodItem(BaseModel):
    name: str
    calories: float
    protein: float
    carbs: float
    fat: float
    serving_size: str

class Meal(BaseModel):
    category: str
    items: List[FoodItem]
    total_calories: float

class DietPlan(BaseModel):
    bmr: float
    tdee: float
    target_calories: float
    macro_goals: dict
    meals: List[Meal]
    advice: List[str]
