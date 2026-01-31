from pymongo import MongoClient
import os

MONGO_URI = "mongodb://localhost:27017" # Default local URI
DB_NAME = "nutrition_ai"

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
users_collection = db["user_plans"]

def save_diet_plan(user_data: dict, diet_plan: dict):
    """Saves the user input and generated plan to MongoDB"""
    try:
        record = {
            "user_input": user_data,
            "generated_plan": diet_plan
        }
        users_collection.insert_one(record)
        return True
    except Exception as e:
        print(f"Error saving to DB: {e}")
        return False
