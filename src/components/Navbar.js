import React from 'react';
import { NavLink } from 'react-router-dom';
import '../App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">NidhiConnect</NavLink>
      <ul className="nav-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/learn">Learn</NavLink></li>
        <li><NavLink to="/quiz">Quiz</NavLink></li>
        <li><NavLink to="/scholarships">Scholarships</NavLink></li> {/* ADDED LINK */}
        <li><NavLink to="/journey">Journey</NavLink></li>
        <li><NavLink to="/support">Support</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;