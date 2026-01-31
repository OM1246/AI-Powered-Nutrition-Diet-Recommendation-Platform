import pandas as pd
import random
import os
import json
from .models import UserData, DietPlan, Meal, FoodItem

DATA_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "food.csv")

def load_data():
    if not os.path.exists(DATA_PATH):
        return []
    
    # Load CSV
    try:
        df = pd.read_csv(DATA_PATH)
        
        # Normalize column names
        # CSV Cols: food, Caloric Value, Fat, Carbohydrates, Protein
        df = df.rename(columns={
            "food": "name", 
            "Caloric Value": "calories",
            "Protein": "protein",
            "Carbohydrates": "carbs",
            "Fat": "fat"
        })
        
        # Fill missing
        df = df.fillna(0)
        
        # Categorize (Simple Keyword Heuristic)
        def categorize(name):
            name = name.lower()
            if any(x in name for x in ["egg", "pancake", "waffle", "cereal", "yogurt", "milk", "toast", "muffin", "biscuit", "croissant", "bagel", "oat"]):
                return "Breakfast"
            elif any(x in name for x in ["soup", "stew", "rice", "pasta", "pizza", "burger", "sandwich", "taco", "burrito", "chicken", "beef", "pork", "fish", "steak", "curry", "noodle"]):
                return "Lunch/Dinner"
            elif any(x in name for x in ["chip", "cookie", "cake", "ice cream", "nut", "fruit", "chocolate", "snack"]):
                return "Snack"
            else:
                return "Lunch/Dinner" # Default
        
        df["category"] = df["name"].apply(categorize)
        df["diet_type"] = "non-veg" # Default, needs advanced logic or NLP to detect veg/vegan
        
        # Simple Logic for Diet Type (Improvement)
        def get_diet_type(name):
            name = name.lower()
            if any(x in name for x in ["chicken", "beef", "pork", "fish", "ham", "bacon", "steak", "crab", "shrimp", "lobster", "tuna", "salmon", "meat", "sausage", "pepperoni"]):
                return ["non-veg"]
            elif any(x in name for x in ["cheese", "milk", "egg", "yogurt", "cream", "butter", "whey"]):
                return ["veg"]
            else:
                return ["veg", "vegan"]
                
        df["diet_type"] = df["name"].apply(get_diet_type)
        df["serving_size"] = "1 serving" # Dataset lacks explicit serving size info
        
        return df.to_dict('records')
        
    except Exception as e:
        print(f"Error loading CSV: {e}")
        return []

from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import StandardScaler
import numpy as np

# Global variables to cache the model
model = None
scaler = None
food_df = None

def train_model():
    """Trains the KNN model on the loaded dataset"""
    global model, scaler, food_df
    
    data = load_data()
    if not data:
        return False
        
    df = pd.DataFrame(data)
    
    # Select features for training
    feature_cols = ['calories', 'protein', 'carbs', 'fat']
    
    # Handle non-numeric gracefully just in case
    for col in feature_cols:
        df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)
        
    X = df[feature_cols].values
    
    # Scale features so calories don't dominate (since they are 100x larger than grams)
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Train KNN
    # We use a simple NearestNeighbors to find foods closest to the "ideal" macro profile
    model = NearestNeighbors(n_neighbors=5, algorithm='auto')
    model.fit(X_scaled)
    
    food_df = df
    return True

def get_closest_foods(target_macros, n=3):
    """
    Finds foods closest to the target vector [calories, protein, carbs, fat]
    target_macros: dict with keys matching feature_cols
    """
    global model, scaler, food_df
    
    if model is None:
        success = train_model()
        if not success:
            return []
            
    # Prepare target vector
    vector = np.array([[
        target_macros.get('calories', 0),
        target_macros.get('protein', 0),
        target_macros.get('carbs', 0),
        target_macros.get('fat', 0)
    ]])
    
    # Scale query
    vector_scaled = scaler.transform(vector)
    
    # Find neighbors
    distances, indices = model.kneighbors(vector_scaled, n_neighbors=n)
    
    # Retrieve food items
    recommendations = []
    for idx in indices[0]:
        item = food_df.iloc[idx]
        recommendations.append(item.to_dict())
        
    return recommendations

def calculate_bmr(user: UserData) -> float:
    # Mifflin-St Jeor Equation
    if user.gender.lower() == 'male':
        bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) + 5
    else:
        bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) - 161
    return round(bmr, 2)

def calculate_tdee(bmr: float, activity: str) -> float:
    multipliers = {
        "sedentary": 1.2,
        "moderate": 1.55,
        "active": 1.725
    }
    return round(bmr * multipliers.get(activity.lower(), 1.2), 2)

def recommend_diet(user: UserData) -> DietPlan:
    bmr = calculate_bmr(user)
    tdee = calculate_tdee(bmr, user.activity)
    
    # Adjust calories for goal
    if user.goal == "weight_loss":
        target_calories = tdee - 500
    elif user.goal == "muscle_gain":
        target_calories = tdee + 500
    else:
        target_calories = tdee

    # Ensure min health limits
    target_calories = max(target_calories, 1200)

    # Macros Split
    if user.goal == "muscle_gain":
        ratios = {"p": 0.35, "c": 0.45, "f": 0.20}
    elif user.goal == "weight_loss":
        ratios = {"p": 0.40, "c": 0.30, "f": 0.30}
    else:
        ratios = {"p": 0.30, "c": 0.40, "f": 0.30}

    macro_goals = {
        "protein": round(target_calories * ratios["p"] / 4, 1),
        "carbs": round(target_calories * ratios["c"] / 4, 1),
        "fat": round(target_calories * ratios["f"] / 9, 1)
    }

    # Ensure model is trained
    if model is None:
        train_model()

    daily_meals = []
    
    meal_distribution = {
        "Breakfast": 0.25,
        "Lunch": 0.35,
        "Snack": 0.10,
        "Dinner": 0.30
    }
    
    for category, ratio in meal_distribution.items():
        # Calculate target macros for this specific meal
        meal_cals = target_calories * ratio
        meal_macros = {
            "calories": meal_cals,
            "protein": macro_goals["protein"] * ratio,
            "carbs": macro_goals["carbs"] * ratio,
            "fat": macro_goals["fat"] * ratio
        }
        
        # Get AI recommendations
        # limiting to 10 candidates to filter by preference
        candidates = get_closest_foods(meal_macros, n=20)
        selected_items = []
        current_cals = 0
        
        # Filter candidates by Diet Preference
        filtered_candidates = []
        for c in candidates:
            # diet_type is a list/array
            d_types = c.get('diet_type', [])
            if user.preference.lower() == "veg":
                if "veg" in d_types or "vegan" in d_types:
                    filtered_candidates.append(c)
            elif user.preference.lower() == "vegan":
                if "vegan" in d_types:
                    filtered_candidates.append(c)
            else:
                filtered_candidates.append(c)
        
        # Filter by Category logic (optional strictness)
        # We try to find a candidate that matches the meal name
        # If no match, we just take the best macro match
        
        final_choice = None
        
        # 1. Try match Category + Diet
        for cand in filtered_candidates:
            if category.lower() in cand.get('category', '').lower() or \
               ("lunch" in category.lower() and "dinner" in cand.get('category', '').lower()):
                final_choice = cand
                break
        
        # 2. If no category match, take best Diet match
        if not final_choice and filtered_candidates:
            final_choice = filtered_candidates[0]
            
        # 3. Fallback to any food if really needed (or empty)
        if not final_choice and candidates:
             final_choice = candidates[0]
             
        if final_choice:
            # Portion Scaling
            # Check how far off the calories are
            # If food is 200 cal and target is 600, we suggest 3 servings?
            # Or simpler: just list it.
            
            # Simple qty calc
            if final_choice['calories'] > 0:
                qty = round(meal_cals / final_choice['calories'], 1)
                qty = max(0.5, min(qty, 4.0)) # Clamp between 0.5 and 4 portions
            else:
                qty = 1.0
                
            food_item = FoodItem(
                name=f"{final_choice['name']}",
                calories=round(final_choice['calories'] * qty, 1),
                protein=round(final_choice['protein'] * qty, 1),
                carbs=round(final_choice['carbs'] * qty, 1),
                fat=round(final_choice['fat'] * qty, 1),
                serving_size=f"{qty} x Serving"
            )
            selected_items.append(food_item)
            current_cals += food_item.calories

        daily_meals.append(Meal(
            category=category,
            items=selected_items,
            total_calories=round(current_cals, 1)
        ))

    advice = [
        f"AI Model Target: {int(target_calories)} kcal",
        f"Goal: {user.goal.replace('_', ' ').title()}",
        f"The AI has selected foods mathematically closest to your optimal macro ratio: {str(ratios)}.",
        f"Ensure to stay hydrated."
    ]

    return DietPlan(
        bmr=bmr,
        tdee=tdee,
        target_calories=round(target_calories, 2),
        macro_goals=macro_goals,
        meals=daily_meals,
        advice=advice
    )
