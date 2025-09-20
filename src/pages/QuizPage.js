import React from 'react';
import '../App.css';

function QuizPage() {
  // Placeholder functions. We can re-implement the quiz logic later.
  const handleDbtQuizClick = () => {
    alert("The DBT Knowledge Quiz will be implemented here!");
  };

  const handleScholarshipQuizClick = () => {
    alert("The Scholarship Eligibility quiz will be implemented here!");
  };

  return (
    <div className="page-wrapper">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Test Your Knowledge</h1>
          <p>Select a quiz to begin your assessment and enhance your skills.</p>
          <div className="hero-buttons">
            <button className="btn-protean-primary" onClick={handleDbtQuizClick}>
              DBT Knowledge Quiz
            </button>
            <button className="btn-protean-secondary" onClick={handleScholarshipQuizClick}>
              Scholarship Eligibility
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizPage;