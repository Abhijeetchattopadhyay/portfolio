import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Database, Terminal } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="skill-cat-icon" />,
    description: "Building responsive, accessible, and dynamic user interfaces with modern web tech.",
    skills: [
      { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "Tailwind", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "CSS3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "Framer", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" },
      { name: "Vite", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" }
    ]
  },
  {
    title: "Backend & Database",
    icon: <Database className="skill-cat-icon" />,
    description: "Architecting scalable data solutions, robust APIs, and secure application backends.",
    skills: [
      { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "MongoDB", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" }
    ]
  },
  {
    title: "Core Languages & Tools",
    icon: <Terminal className="skill-cat-icon" />,
    description: "Foundational programming languages and essential developer tools for workflow.",
    skills: [
      { name: "C++", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
      { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="content-section" style={{ position: 'relative' }}>
      
      <motion.div
        className="section-header-ref"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="font-display">Tech Universe</h2>
      </motion.div>
      
      <div className="skills-bento-grid">
        {skillCategories.map((category, idx) => (
          <motion.div 
            key={category.title}
            className={`bento-card skill-category-card card-${idx}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <div className="bento-glow"></div>
            <div className="skill-cat-header">
              {category.icon}
              <h3>{category.title}</h3>
            </div>
            <p className="skill-cat-desc">{category.description}</p>
            
            <div className="skill-pills">
              {category.skills.map((skill, i) => (
                <motion.div 
                  key={skill.name} 
                  className="skill-pill-modern glass"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: (idx * 0.1) + (i * 0.05) }}
                >
                  <img src={skill.src} alt={skill.name} />
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      
    </section>
  );
};

export default Skills;
