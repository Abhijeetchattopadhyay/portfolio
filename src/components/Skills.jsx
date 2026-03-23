import React from 'react';
import { motion } from 'framer-motion';

const ring1 = [
  { name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Node.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' }
];

const ring2 = [
  { name: 'MongoDB', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Tailwind', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Git', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' }
];

const ring3 = [
  { name: 'Vite', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
  { name: 'CSS3', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'Framer', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framer/framer-original.svg' },
  { name: 'C++', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  { name: 'Java', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' }
];

const Skills = () => {
  return (
      <section id="skills" className="content-section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="blob blob-1" style={{ top: '20%', left: '5%', opacity: 0.2 }}></div>
        <motion.h2 
          className="font-display"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Tech Universe
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, type: "spring" }}
          className="skills-orbit-container"
        >
          <div className="orbit-center-core">
            <h3>Core<br/>Stack</h3>
          </div>

          <div className="orbit-ring" style={{ width: '220px', height: '220px', animationDuration: '20s' }}>
            {ring1.map((skill, i) => {
               const angle = (360 / ring1.length) * i;
               return (
                 <div className="orbit-planet-pos" key={skill.name} style={{ transform: `rotate(${angle}deg) translateX(110px)` }}>
                   <div className="orbit-planet-unrotate" style={{ transform: `rotate(-${angle}deg)` }}>
                      <div className="orbit-planet-counter" style={{ animationDuration: '20s' }}>
                         <div className="skill-planet glass" data-name={skill.name}>
                            <img src={skill.src} alt={skill.name} />
                         </div>
                      </div>
                   </div>
                 </div>
               )
            })}
          </div>

          <div className="orbit-ring reverse" style={{ width: '380px', height: '380px', animationDuration: '30s' }}>
            {ring2.map((skill, i) => {
               const angle = (360 / ring2.length) * i;
               return (
                 <div className="orbit-planet-pos" key={skill.name} style={{ transform: `rotate(${angle}deg) translateX(190px)` }}>
                   <div className="orbit-planet-unrotate" style={{ transform: `rotate(-${angle}deg)` }}>
                      <div className="orbit-planet-counter reverse" style={{ animationDuration: '30s' }}>
                         <div className="skill-planet glass" data-name={skill.name}>
                            <img src={skill.src} alt={skill.name} />
                         </div>
                      </div>
                   </div>
                 </div>
               )
            })}
          </div>

          <div className="orbit-ring" style={{ width: '540px', height: '540px', animationDuration: '40s' }}>
            {ring3.map((skill, i) => {
               const angle = (360 / ring3.length) * i;
               return (
                 <div className="orbit-planet-pos" key={skill.name} style={{ transform: `rotate(${angle}deg) translateX(270px)` }}>
                   <div className="orbit-planet-unrotate" style={{ transform: `rotate(-${angle}deg)` }}>
                      <div className="orbit-planet-counter" style={{ animationDuration: '40s' }}>
                         <div className="skill-planet glass" data-name={skill.name}>
                            <img src={skill.src} alt={skill.name} />
                         </div>
                      </div>
                   </div>
                 </div>
               )
            })}
          </div>
        </motion.div>
      </section>
  );
};

export default Skills;
