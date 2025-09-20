import React, { useState } from 'react';
import './ScholarshipCard.css';

const ScholarshipCard = ({ scholarship }) => {
  const [isOpen, setIsOpen] = useState(false);

  const getCategoryColor = (name) => {
    if (name.includes("SC") || name.includes("Minority")) return "category-accent";
    if (name.includes("Girls") || name.includes("AICTE")) return "category-primary";
    if (name.includes("Merit") || name.includes("NMMS")) return "category-gradient";
    return "category-secondary";
  };

  const getCategoryName = (name) => {
    if (name.includes("SC")) return "SC";
    if (name.includes("Minority")) return "Minority";
    if (name.includes("Girls")) return "Girls";
    if (name.includes("Merit")) return "Merit";
    return "General";
  };

  return (
    <>
      <div className="scholarship-card" onClick={() => setIsOpen(true)}>
        <div className="card-content">
          <div className="card-header">
            <div className="card-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" fill="currentColor"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" fill="currentColor"/>
              </svg>
            </div>
            <div className={`category-badge ${getCategoryColor(scholarship.name)}`}>
              {getCategoryName(scholarship.name)}
            </div>
          </div>
          
          <h3 className="card-title">{scholarship.name}</h3>
          
          <div className="card-info">
            <div className="info-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span>{scholarship.eligibility.split(',')[0]}...</span>
            </div>
          </div>
          
          <div className="card-benefits">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="2"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>{scholarship.benefits.split(' ').slice(0, 4).join(' ')}...</span>
          </div>
          
          <button className="card-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 16v-4M12 8h.01" stroke="currentColor" strokeWidth="2"/>
            </svg>
            View Details
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{scholarship.name}</h2>
            </div>
            
            <div className="modal-body">
              <div className="info-section">
                <h4 className="info-title">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Eligibility Criteria
                </h4>
                <p className="info-text">{scholarship.eligibility}</p>
              </div>
              
              <div className="info-section">
                <h4 className="info-title">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="2"/>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Benefits & Amount
                </h4>
                <p className="info-text">{scholarship.benefits}</p>
              </div>
              
              <div className="modal-actions">
                <button
                  className="apply-button"
                  onClick={() => window.open(scholarship.applyLink, '_blank')}
                >
                  Apply Now
                </button>
                <button className="close-button" onClick={() => setIsOpen(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ScholarshipCard;