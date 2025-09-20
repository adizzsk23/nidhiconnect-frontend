import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LearnPage from './pages/LearnPage';
import QuizPage from './pages/QuizPage';
import JourneyPage from './pages/JourneyPage';
import SupportPage from './pages/SupportPage';
import ScholarshipPage from './pages/ScholarshipPage'; // IMPORT NEW PAGE

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="page-wrapper">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/scholarships" element={<ScholarshipPage />} /> {/* ADDED ROUTE */}
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/support" element={<SupportPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;