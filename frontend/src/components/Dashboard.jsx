import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import MealPlan from './MealPlan';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = ({ data }) => {
    const { macro_goals, tdee, bmr, meals } = data;

    const macroData = {
        labels: ['Protein', 'Carbs', 'Fats'],
        datasets: [
            {
                data: [macro_goals.protein, macro_goals.carbs, macro_goals.fat],
                backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
                borderWidth: 0,
            },
        ],
    };

    const caloriesData = {
        labels: ['BMR', 'TDEE', 'Target'],
        datasets: [
            {
                label: 'Calories',
                data: [bmr, tdee, data.target_calories],
                backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(54, 162, 235, 0.6)', 'rgba(75, 192, 192, 0.8)'],
                borderColor: ['rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)', 'rgba(75, 192, 192, 1)'],
                borderWidth: 1,
            },
        ],
    };

    return (
    <div style={{ padding: '1rem 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        
        {/* Stats Card */}
        <div className="glass-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Energy Balance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Base Metabolic Rate</span>
              <strong style={{ fontSize: '1.2rem' }}>{bmr}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Daily Expenditure</span>
              <strong style={{ fontSize: '1.2rem' }}>{tdee}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>TARGET GOAL</span>
              <strong style={{ fontSize: '2rem', color: '#fff', textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>{data.target_calories}</strong>
            </div>
          </div>
        </div>

        {/* Macros Chart */}
        <div className="glass-card animate-slide-up" style={{ animationDelay: '0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ marginBottom: '1.5rem', alignSelf: 'flex-start', color: '#0575e6', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Macro Split</h3>
          <div style={{ width: '220px', height: '220px', position: 'relative' }}>
            <Doughnut 
                data={macroData} 
                options={{ 
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom', labels: { color: '#fff', padding: 20 } }
                    },
                    elements: { arc: { borderWidth: 0 } }
                }} 
            />
          </div>
        </div>
      </div>

      <div className="animate-slide-up" style={{ marginBottom: '3rem', animationDelay: '0.3s' }}>
        <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>🤖</span> AI Insights
            </h3>
            <ul style={{ paddingLeft: '1.5rem', color: '#dfe6e9', lineHeight: '1.8' }}>
                {data.advice.map((tip, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem' }}>{tip}</li>
                ))}
            </ul>
        </div>
      </div>

      <MealPlan plan={data} />
    </div>
  );
};

export default Dashboard;
