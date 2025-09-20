import React from 'react';
import './ScholarshipHero.css';

const ScholarshipHero = () => {
  return (
    <div className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title fade-in">
            Scholarship Portal
          </h1>
          <p className="hero-subtitle fade-in">
            Empowering dreams through education. Discover scholarships that match your profile and unlock opportunities for academic excellence.
          </p>
          
          <div className="hero-stats fade-in">
            <div className="stat-item">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7l9 5 9-5-9-5z" fill="currentColor"/>
                  <path d="M3 17l9 5 9-5M3 12l9 5 9-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <div className="stat-content">
                <span className="stat-number">13+</span>
                <span className="stat-label">Scholarships Available</span>
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <div className="stat-content">
                <span className="stat-number">All</span>
                <span className="stat-label">Inclusive Categories</span>
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M6 12v5c3 0 5-1 5-5" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <div className="stat-content">
                <span className="stat-number">Class I</span>
                <span className="stat-label">to PhD Level</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-decoration">
          <div className="decoration-circle float"></div>
          <div className="decoration-circle-2 float"></div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipHero;