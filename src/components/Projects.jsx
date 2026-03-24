import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: "Pest Identification Management System",
    description: "A full-stack MERN application featuring user authentication, secure payment gateway integration, and a dynamic product catalog.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
    githubLink: "https://github.com/Abhijeetchattopadhyay/pest-identification-management",
    liveLink: "#",
    tags: ["Tailwind CSS", "PHP", "HTML"]
  },
  {
    id: 2,
    title: "Dance Studio Management System",
    description: "A productivity tool allowing users to manage tasks with drag-and-drop Kanban boards, team collaboration, and real-time updates.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    githubLink: "https://github.com/Abhijeetchattopadhyay/Dance-Studio",
    liveLink: "#",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"]
  },
  {
    id: 3,
    title: "Healthify — Preventive Diabetes Care Platform",
    description: "A striking, highly interactive personal portfolio website featuring 3D CSS animations, dark/light mode toggle, and glowing effects.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    githubLink: "https://github.com/Abhijeetchattopadhyay/healthify",
    liveLink: "#",
    tags: ["React", "CSS3", "Vite"]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-ref-section">
      <h2 className="projects-ref-title">Selected Works</h2>
      <div className="projects-grid-ref">
        {projectsData.map(project => (
          <div key={project.id} className="project-card-ref">
            <div className="project-image-ref">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-info-ref">
              <h3>{project.title}</h3>

              <div className="project-tags-ref">
                {project.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>

              <p>{project.description}</p>

              <div className="project-links-ref">
                <a href={project.githubLink} target="_blank" rel="noreferrer" className="project-link-btn">
                  <Github size={18} /> Code
                </a>
                <a href={project.liveLink} target="_blank" rel="noreferrer" className="project-link-btn">
                  <ExternalLink size={18} /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
