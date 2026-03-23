import React from 'react';

const About = () => {
  return (
      <section id="about" className="about-ref-section">
        <h2 className="about-ref-title">About Me</h2>
        <div className="about-ref-content">
          <div className="about-ref-text">
            <p>
              I'm <strong className="text-accent">Abhijeet Chattopadhyay</strong>, a developer who loves understanding how things work behind the scenes. I enjoy solving problems using C++, Data Structures, and Full Stack Web Development (MERN).
            </p>
            <p>
              I focus on writing clean logic and building interactive, user-friendly applications. What makes me different is my mindset — I don't just code to make things run, I learn deeply to understand why they work.
            </p>
          </div>
          <div className="about-ref-image">
            <img src="/profilepic/Abhi.jpg" alt="Abhijeet Chattopadhyay" />
          </div>
        </div>
      </section>
  );
};

export default About;
