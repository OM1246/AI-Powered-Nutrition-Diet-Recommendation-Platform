import React, { useState } from 'react';

const UserForm = ({ onSubmit, loading }) => {
    const [formData, setFormData] = useState({
        age: 25,
        gender: 'male',
        height: 175,
        weight: 70,
        activity: 'moderate',
        preference: 'non-veg',
        goal: 'maintenance',
        allergies: '',
        conditions: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Convert strings to proper types
        const payload = {
            ...formData,
            age: parseInt(formData.age),
            height: parseFloat(formData.height),
            weight: parseFloat(formData.weight),
            allergies: formData.allergies ? formData.allergies.split(',').map(s => s.trim()) : [],
            conditions: formData.conditions ? formData.conditions.split(',').map(s => s.trim()) : []
        };
        onSubmit(payload);
    };

    return (
    <div className="glass-card animate-slide-up" style={{ maxWidth: '600px', margin: '0 auto', borderTop: '4px solid var(--primary)' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center', fontSize: '2rem' }}>
        <span className="text-gradient">Your Bio-Profile</span>
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Age</label>
            <input type="number" name="age" className="form-input" value={formData.age} onChange={handleChange} required placeholder="25" />
          </div>
          <div className="form-group">
            <label className="form-label">Gender</label>
            <select name="gender" className="form-select" value={formData.gender} onChange={handleChange}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Height (cm)</label>
            <input type="number" name="height" className="form-input" value={formData.height} onChange={handleChange} required placeholder="175" />
          </div>
          <div className="form-group">
            <label className="form-label">Weight (kg)</label>
            <input type="number" name="weight" className="form-input" value={formData.weight} onChange={handleChange} required placeholder="70" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Activity Level</label>
          <select name="activity" className="form-select" value={formData.activity} onChange={handleChange}>
            <option value="sedentary">Sedentary (Office job, no exercise)</option>
            <option value="moderate">Moderate (Exercise 3-5 days/week)</option>
            <option value="active">Active (Athlete, physical job)</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Dietary Preference</label>
          <select name="preference" className="form-select" value={formData.preference} onChange={handleChange}>
            <option value="veg">Vegetarian</option>
            <option value="non-veg">Non-Vegetarian</option>
            <option value="vegan">Vegan</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Fitness Goal</label>
          <select name="goal" className="form-select" value={formData.goal} onChange={handleChange}>
            <option value="weight_loss">Weight Loss (Cut)</option>
            <option value="muscle_gain">Muscle Gain (Bulk)</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }} disabled={loading}>
          {loading ? 'AI Engine Running...' : 'Generate Optimized Plan'}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
