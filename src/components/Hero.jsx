import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
      <main id="home" className="hero-modern-section">
        <div className="hero-modern-container">
          <motion.div 
            className="hero-modern-content glass-panel"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.p 
              className="hero-modern-greeting font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Hello, I'm
            </motion.p>
            
            <motion.h1 
              className="hero-modern-name font-display"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Abhijeet Chattopadhyay
            </motion.h1>
            
            <motion.h2 
              className="hero-modern-role text-gradient font-display"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Full Stack Developer
            </motion.h2>
            
            <motion.p 
              className="hero-modern-desc"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              I build fast, scalable web apps with clean backend logic and beautiful data-driven user experiences. 
              Translating ideas into elegant digital solutions.
            </motion.p>
            
            <motion.div 
              className="hero-modern-btns"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              <a href="#projects" className="btn-modern-primary hover-lift">
                <span>View Projects</span>
                <div className="btn-glow"></div>
              </a>
              <a href="#contact" className="btn-modern-secondary hover-lift">Contact Me</a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Scroll indicator overlay */}
        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="mouse-wheel">
            <div className="wheel-dot"></div>
          </div>
          <span className="scroll-text">SCROLL</span>
        </motion.div>
      </main>
    );
};

export default Hero;
