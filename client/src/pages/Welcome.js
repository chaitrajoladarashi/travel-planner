import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <div className="home-hero">
      <div className="hero-content glass-panel">
        <h1>Welcome to TravelPlanner</h1>
        <p>Your journey to organized, stress-free travel starts here. Curate, manage, and track your adventures in one seamless experience.</p>
        <div className="hero-buttons">
          <button className="btn gradient" onClick={() => navigate('/register')}>Start Planning Now</button>
        </div>
      </div>
    </div>
  );
};

export default Welcome; 