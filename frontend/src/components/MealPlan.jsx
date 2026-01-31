import React from 'react';

const MealCard = ({ meal }) => {
  return (
    <div className="glass-card" style={{ marginBottom: '1rem', position: 'relative', overflow: 'hidden' }}>
        {/* Glow effect */}
        <div style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, height: '4px', 
            background: meal.category === 'Breakfast' ? '#f39c12' : 
                        meal.category === 'Lunch' ? '#2ecc71' : 
                        meal.category === 'Dinner' ? '#9b59b6' : '#3498db'
        }}></div>
        
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.2rem'}}>{meal.category}</h3>
        <span style={{ 
            background: 'rgba(255,255,255,0.1)', 
            padding: '0.4rem 1rem', 
            borderRadius: '20px', 
            fontSize: '0.9rem',
            border: '1px solid rgba(255,255,255,0.1)'
        }}>
          {meal.total_calories} kcal
        </span>
      </div>
      <div>
        {meal.items.map((item, idx) => (
          <div key={idx} style={{ 
              padding: '1rem', 
              background: 'rgba(0,0,0,0.2)', 
              borderRadius: '12px', 
              marginBottom: '0.8rem',
              border: '1px solid rgba(255,255,255,0.05)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: 600, fontSize: '1.05rem', color: '#fff' }}>{item.name}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.serving_size}</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', gap: '1.5rem', marginTop: '0.5rem' }}>
              <span><strong style={{ color: '#3498db' }}>P:</strong> {item.protein}g</span>
              <span><strong style={{ color: '#2ecc71' }}>C:</strong> {item.carbs}g</span>
              <span><strong style={{ color: '#f1c40f' }}>F:</strong> {item.fat}g</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MealPlan = ({ plan }) => {
  if (!plan) return null;

  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <span className="text-gradient" style={{ backgroundImage: 'linear-gradient(135deg, #FFF 0%, #AAA 100%)' }}>Weekly Meal Stucture</span>
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {plan.meals.map((meal, idx) => (
          <MealCard key={idx} meal={meal} />
        ))}
      </div>
    </div>
  );
};

export default MealPlan;
