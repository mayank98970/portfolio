import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate Computer Science student with a strong foundation in modern web technologies and programming languages. 
              I enjoy creating software that solves real-world problems and provides exceptional user experiences.
            </p>
            <p>
              With expertise in React, Next.js, TypeScript, and various programming languages like Python, C++, and Java, 
              I build responsive, accessible, and performant web applications. I'm always eager to learn new technologies 
              and best practices to stay current in this ever-evolving field.
            </p>
            <p>
              My projects range from full-stack e-commerce applications to compiler development and operating system creation, 
              demonstrating my versatility and problem-solving abilities.
            </p>
          </div>
          
          <div className="about-stats">
            <div className="stat-item">
              <h3>7.2</h3>
              <p>CGPA</p>
            </div>
            <div className="stat-item">
              <h3>5+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3>3+</h3>
              <p>Certifications</p>
            </div>
          </div>
        </div>

        <div className="education-section">
          <h3>Education</h3>
          <div className="education-item">
            <h4>Bachelor of Technology in Computer Science and Engineering</h4>
            <p className="institution">Graphic Era Hill University, Dehradun</p>
            <p className="duration">2022 - 2026</p>
            <p>CGPA: 7.2</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 