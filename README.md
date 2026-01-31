# 🥗 AI Nutritionist

> **Personalized Bio-Hacking & Diet Optimization Platform**

![React](https://img.shields.io/badge/Frontend-React_Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Python](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![AI](https://img.shields.io/badge/AI_Engine-KNN_Scikit--Learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)
![Style](https://img.shields.io/badge/UI-Glassmorphism-FF69B4?style=for-the-badge)

<br />

## 🔮 The Vision

**AI Nutritionist** isn't just a calorie counter. It's an intelligent, **bio-hacking assistant** designed to align your nutrition with your DNA.

Powered by a **K-Nearest Neighbors (KNN)** Machine Learning algorithm, it mathematically calculates the perfect meal vectors (Carbs, Protein, Fat) for your specific body type and goals, selecting the optimal foods from a dataset of 500+ items.

Wrapped in a stunning, **animated Glassmorphism UI**, it turns diet planning into a premium experience.

---

## ✨ Key Features

- **🧠 Intelligent AI Engine**: Uses `scikit-learn` to find food items that are mathematically closest to your ideal macro ratios.
- **🎨 Glassmorphism UI**: A futuristic design featuring blur effects, neon accents, and animated gradients.
- **📊 Dynamic Visualization**: Real-time charts via `Chart.js` to visualize your caloric balance and macro split.
- **🔍 Smart Categorization**: Auto-detects Vegetarian/Vegan/Non-Veg status and meal types (Breakfast/Lunch/Dinner) from raw data.
- **⚡ Blazing Fast**: Built on **FastAPI** and **Vite** for instant feedback.

---

## 🛠️ Tech Stack

### **Frontend**

- **React 18** (Vite)
- **Chart.js** (Data Viz)
- **CSS3 Variables** (Theming)
- **Outfit & Momo Signature** (Typography)

### **Backend**

- **FastAPI** (High-performance API)
- **Pandas** (Data Manipulation)
- **Scikit-Learn** (KNN Model)
- **KaggleHub** (Dataset Integration)

---

## 🚀 Getting Started

### 1. Backend Setup

The brain of the operation.

```bash
cd backend
# Install dependencies
pip install -r requirements.txt

# Run the AI Engine
python -m uvicorn app.main:app --reload
```

_Server runs at: `http://localhost:8000`_

### 2. Frontend Setup

The beautiful interface.

```bash
cd frontend
# Install dependencies
npm install

# Launch UI
npm run dev
```

_App runs at: `http://localhost:5173`_

---

## 📸 Screenshots

_(Add screenshots here)_

---

## 🧬 Model Mechanics

The system moves beyond simple rule-based logic:

1.  **Vectorization**: Each food item is plotted as a point in 4D space (Calories, P, C, F).
2.  **Target Calculation**: Your BMR & TDEE determine the "Target Vector".
3.  **Nearest Neighbor Search**: The AI finds food points with the shortest Euclidean distance to your target vector.

---

<div align="center">

**Developed with 🧪 by [Your Name]**

</div>
