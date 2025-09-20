import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

// --- SVG Components for the new interactive phone mockups ---
const PhoneQuiz = () => (
    <svg viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="400" rx="20" fill="#181818"/>
        <text x="100" y="50" fontFamily="Inter" fontSize="16" fontWeight="bold" fill="#00ff88" textAnchor="middle">DBT Knowledge Quiz</text>
        <rect x="20" y="80" width="160" height="60" rx="10" fill="#282828"/>
        <text x="100" y="105" fontFamily="Inter" fontSize="10" fill="#eee" textAnchor="middle">Mission: Deep Cover</text>
        <rect x="20" y="150" width="160" height="40" rx="8" fill="#282828"/>
        <rect x="20" y="200" width="160" height="40" rx="8" fill="#282828"/>
        <rect x="20" y="250" width="160" height="40" rx="8" fill="#282828"/>
        <rect x="40" y="320" width="120" height="30" rx="15" fill="#00ff88"/>
        <text x="100" y="340" fontFamily="Inter" fontSize="12" fill="#000" textAnchor="middle">Execute Mission</text>
    </svg>
);
const PhoneEligibility = () => (
    <svg viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="400" rx="20" fill="#181818"/>
        <text x="100" y="50" fontFamily="Inter" fontSize="16" fontWeight="bold" fill="#00ff88" textAnchor="middle">Eligibility Checker</text>
        <rect x="20" y="80" width="160" height="10" rx="5" fill="#282828"/>
        <rect x="20" y="100" width="120" height="10" rx="5" fill="#282828"/>
        <rect x="20" y="130" width="160" height="10" rx="5" fill="#282828"/>
        <rect x="20" y="150" width="140" height="10" rx="5" fill="#282828"/>
        <rect x="20" y="180" width="160" height="10" rx="5" fill="#282828"/>
        <rect x="20" y="200" width="100" height="10" rx="5" fill="#282828"/>
        <rect x="40" y="320" width="120" height="30" rx="15" fill="#00ff88"/>
        <text x="100" y="340" fontFamily="Inter" fontSize="12" fill="#000" textAnchor="middle">Check Now</text>
    </svg>
);
const PhoneTracker = () => (
    <svg viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="400" rx="20" fill="#181818"/>
        <text x="100" y="50" fontFamily="Inter" fontSize="16" fontWeight="bold" fill="#00ff88" textAnchor="middle">Finance Tracker</text>
        <circle cx="100" cy="150" r="60" stroke="#282828" strokeWidth="10" />
        <circle cx="100" cy="150" r="60" stroke="#00ff88" strokeWidth="10" strokeDasharray="282.7" strokeDashoffset="70" transform="rotate(-90 100 150)"/>
        <text x="100" y="155" fontFamily="Inter" fontSize="24" fontWeight="bold" fill="#fff" textAnchor="middle">₹2,360</text>
        <text x="100" y="175" fontFamily="Inter" fontSize="10" fill="#aaa" textAnchor="middle">Balance</text>
        <rect x="20" y="250" width="160" height="40" rx="8" fill="#282828"/>
        <text x="30" y="275" fontFamily="Inter" fontSize="12" fill="#eee">Scholarship</text>
        <text x="160" y="275" fontFamily="Inter" fontSize="12" fill="#00ff88" textAnchor="end">+₹10,000</text>
    </svg>
);


function HomePage() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    { name: "Gamified Quizzes", description: "Master DBT concepts with our interactive 'Agent 007' missions.", component: <PhoneQuiz /> },
    { name: "Eligibility Checker", description: "Instantly find out which government scholarships you can apply for.", component: <PhoneEligibility /> },
    { name: "Finance Tracker", description: "Set goals and manage your funds with our easy-to-use tools.", component: <PhoneTracker /> },
  ];

  return (
    <div className="hero-section fade-in">
      <div className="hero-content">
        <h1 className="hero-title">Unlock Your Educational Benefits.</h1>
        <p className="hero-subtitle">
          NidhiConnect demystifies DBT accounts and scholarships. 
          Learn, track, and get the funds you deserve, hassle-free.
        </p>
        <Link to="/learn" className="btn-primary">Start Learning Now</Link>
      </div>

      {/* --- THIS IS THE NEW, REFORMATTED SECTION --- */}
      <div className="new-features-section">
        <div className="feature-list-container">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`feature-item ${activeFeature === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveFeature(index)}
            >
              <h3>{feature.name}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
        <div className="feature-phone-mockup">
          <div className="phone-body">
            <div className="phone-screen">
              {features[activeFeature].component}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;