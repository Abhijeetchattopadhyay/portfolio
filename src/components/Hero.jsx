import React from 'react';

const Hero = () => {
    return (
      <main id="home" className="hero-simple-section">
        <div className="hero-simple-container">
          <div className="hero-simple-content">
            <p className="hero-simple-greeting">Hello, I'm</p>
            <h1 className="hero-simple-name">Abhijeet Chattopadhyay</h1>
            <h2 className="hero-simple-role">Full Stack Developer</h2>
            <p className="hero-simple-desc">
              I build fast, scalable web apps with clean backend logic and beautiful user experiences.
            </p>
            <div className="hero-simple-btns">
              <a href="#projects" className="btn-dark">View Projects</a>
              <a href="#contact" className="btn-outline">Contact Me</a>
            </div>
          </div>
        </div>
      </main>
    );
};

export default Hero;
