import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const Resume = () => {
  return (
      <section id="resume" className="content-section" style={{ position: 'relative' }}>
        {/* Decorative background glow for the section */}
        <div className="blob-resume"></div>
        
        <motion.h2 
          className="font-display"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Resume
        </motion.h2>
        
        <div className="resume-split-container">
          
          {/* Left Column: Info & Stats */}
          <div className="resume-left">
            <motion.p 
              className="resume-intro"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              I'm a passionate Full-Stack Developer with hands-on
              experience in building modern web applications. My focus
              is on writing clean, efficient code and creating seamless
              user experiences.
            </motion.p>
            
            <motion.div 
              className="resume-stats"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                visible: { transition: { staggerChildren: 0.15 } }
              }}
            >
              {[
                { num: "10+", label: "PROJECTS BUILT" },
                { num: "10+", label: "TECHNOLOGIES" },
                { num: "4+", label: "YEARS LEARNING" }
              ].map((stat, i) => (
                <motion.div 
                  className="stat-item" 
                  key={i}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  transition={{ duration: 0.5, type: 'spring' }}
                >
                  <span className="stat-number text-gradient font-display">{stat.num}</span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.a 
              href="/Resume/Abhijeet_CV.pdf" 
              download="Abhijeet_CV.pdf" 
              className="primary-btn download-btn"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} /> Download Resume
            </motion.a>
          </div>

          {/* Right Column: Terminal JSON */}
          <motion.div 
            className="resume-right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="terminal-wrapper">
              <div className="terminal-window glass" style={{ width: '100%', maxWidth: '100%', margin: 0 }}>
                <div className="terminal-header">
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <div className="terminal-title">resume.json <span className="blinking-cursor">_</span></div>
                </div>
                <div className="terminal-body font-mono terminal-json">
<pre><code>{`{
  "`}<span className="json-key">name</span>{`": "`}<span className="json-string">Abhijeet Chattopadhyay</span>{`",
  "`}<span className="json-key">title</span>{`": "`}<span className="json-string">Full-Stack Developer</span>{`",
  "`}<span className="json-key">experience</span>{`": [
    {
      "`}<span className="json-key">role</span>{`": "`}<span className="json-string">Freelance Full-Stack Developer</span>{`",
      "`}<span className="json-key">duration</span>{`": "`}<span className="json-string">2024 - Present</span>{`",
      "`}<span className="json-key">skills</span>{`": ["`}<span className="json-string">React</span>{`", "`}<span className="json-string">Node.js</span>{`", "`}<span className="json-string">MongoDB</span>{`"]
    }
  ],
  "`}<span className="json-key">education</span>{`": {
    "`}<span className="json-key">degree</span>{`": "`}<span className="json-string">B.Tech</span>{`",
    "`}<span className="json-key">field</span>{`": "`}<span className="json-string">Computer Science</span>{`",
    "`}<span className="json-key">status</span>{`": "`}<span className="json-string">Graduated</span>{`"
  },
  "`}<span className="json-key">skills</span>{`": [
    "`}<span className="json-string">JavaScript</span>{`", "`}<span className="json-string">React</span>{`", "`}<span className="json-string">Node.js</span>{`",
    "`}<span className="json-string">Express</span>{`", "`}<span className="json-string">MongoDB</span>{`", "`}<span className="json-string">C++</span>{`",
    "`}<span className="json-string">TailwindCSS</span>{`", "`}<span className="json-string">Java</span>{`"
  ],
  "`}<span className="json-key">languages</span>{`": ["`}<span className="json-string">English</span>{`", "`}<span className="json-string">Hindi</span>{`", "`}<span className="json-string">Bengali</span>{`"],
  "`}<span className="json-key">available</span>{`": `}<span className="json-boolean">true</span>{`
}`}</code></pre>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
  );
};
export default Resume;
