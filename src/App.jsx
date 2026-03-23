import React, { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Terminal from './components/Terminal';
import Resume from './components/Resume';
import Contact from './components/Contact';

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="portfolio-container">
      <div
        className="cursor-glow"
        style={{
          left: mousePosition.x,
          top: mousePosition.y
        }}
      />

      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Terminal />
      <Resume />
      <Contact />

    </div>
  );
};

export default App;