import React from 'react';

const Navbar = ({ activeSection, setActiveSection }) => {
  return (
      <nav className="fixed-nav">
        <div className="nav-logo">Abhijeet<span>.dev</span></div>
        <div className="nav-pill-container">
          {['home', 'about', 'skills', 'projects', 'certificates', 'terminal', 'resume', 'contact'].map((obj) => (
            <a
              key={obj}
              href={`#${obj}`}
              className={`nav-item ${activeSection === obj ? 'active' : ''}`}
              onClick={() => setActiveSection(obj)}
            >
              {obj.charAt(0).toUpperCase() + obj.slice(1)}
            </a>
          ))}
          <button className="theme-toggle-btn" onClick={() => document.documentElement.classList.toggle('dark')} aria-label="Toggle Theme">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          </button>
        </div>
      </nav>
  );
};

export default Navbar;
