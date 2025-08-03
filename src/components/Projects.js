import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-commerce App",
      description: "A full-stack e-commerce application with user authentication via Google OAuth, product catalogue with brand-specific pages, shopping cart and wish list functionality, product reviews and ratings system, multi-step checkout process, order history and admin dashboard, responsive design optimized for mobile devices.",
      image: "🛒",
      technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth.js"],
      category: "fullstack",
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      id: 2,
      title: "C-Compiler",
      description: "Developed a compiler for C language, covering all 6 phases: lexical analyzer, syntax analyzer, semantic analyzer, intermediate code generator, code optimization, and target code generator.",
      image: "⚙️",
      technologies: ["C", "Flex", "Bison", "NASM"],
      category: "system",
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      id: 3,
      title: "Personal Portfolio",
      description: "A modern, responsive portfolio website built with React featuring smooth animations, interactive components, and a beautiful black and gold theme. Includes sections for about, skills, projects, and contact with form functionality.",
      image: "💼",
      technologies: ["React", "CSS3", "JavaScript", "Responsive Design"],
      category: "frontend",
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 4,
      title: "Crowd Management System",
      description: "Developed a live-tracking system for crowd density management using object detection algorithms. Reduced emergency response simulation time by 30% through interactive UI dashboards.",
      image: "👥",
      technologies: ["Python", "OpenCV", "Computer Vision"],
      category: "ai",
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 5,
      title: "Spotify Clone",
      description: "Developed a Spotify clone using HTML, CSS, JavaScript. Created a responsive music player with playlist and seek bar, dynamic UI.",
      image: "🎵",
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "frontend",
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 6,
      title: "Bootable Shell OS",
      description: "Developed a lightweight, custom operating system with a basic shell interface that runs directly from boot without any underlying OS.",
      image: "💻",
      technologies: ["Assembly", "C", "Operating Systems"],
      category: "system",
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'fullstack', label: 'Full Stack' },
    { key: 'system', label: 'System' },
    { key: 'ai', label: 'AI/ML' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className={`project-card ${project.featured ? 'featured' : ''}`}>
              <div className="project-image">
                <div className="project-icon">{project.image}</div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <p>Interested in working together? Let's discuss your project!</p>
          <button 
            className="btn btn-primary"
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects; 