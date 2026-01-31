import React, { useState } from 'react';
import axios from 'axios';
import UserForm from './components/UserForm';
import Dashboard from './components/Dashboard';

function App() {
  const [step, setStep] = useState(1); // 1: Form, 2: Dashboard
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      // API Call to Backend
      const response = await axios.post('http://127.0.0.1:8000/api/recommend', formData);
      setDietPlan(response.data);
      setStep(2);
    } catch (err) {
      console.error(err);
      setError("Failed to generate plan. Please ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* Decorative Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <header style={{ padding: '3rem 0', textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }} className="animate-slide-up">
          <span className="text-gradient">AI Nutritionist</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', animationDelay: '0.1s' }} className="animate-slide-up">
          Personalized Bio-Hacking & Diet Optimization Platform
        </p>
      </header>

      <main style={{ position: 'relative', zIndex: 1 }}>
        {error && (
          <div className="glass-card" style={{ borderColor: '#ef4444', color: '#ef4444', marginBottom: '2rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {step === 1 && (
          <UserForm onSubmit={handleFormSubmit} loading={loading} />
        )}

        {step === 2 && dietPlan && (
          <div className="animate-slide-up">
            <button 
              onClick={() => setStep(1)}
              className="btn btn-outline"
              style={{ marginBottom: '2rem' }}
            >
              ← Back to Profile
            </button>
            <Dashboard data={dietPlan} />
          </div>
        )}
      </main>

      <footer style={{ marginTop: '5rem', textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: '2rem' }}>
        <p>© 2026 AI Nutrition Platform. Designed for Excellence.</p>
      </footer>
    </div>
  );
}

export default App;
