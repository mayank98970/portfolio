import React from 'react';
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'React.js', level: 85, icon: '⚛️' },
    { name: 'Next.js', level: 80, icon: '🟦' },
    { name: 'TypeScript', level: 75, icon: '🔵' },
    { name: 'JavaScript', level: 90, icon: '🟨' },
    { name: 'HTML/CSS', level: 95, icon: '🌐' },
    { name: 'Python', level: 85, icon: '🐍' },
    { name: 'C++', level: 80, icon: '⚙️' },
    { name: 'Java', level: 75, icon: '☕' }
  ];

  const tools = [
    'VS Code', 'Cursor Editor', 'Git', 'GitHub', 'MongoDB', 'MySQL', 'Figma'
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        
        <div className="skills-content">
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-header">
                  <span className="skill-icon">{skill.icon}</span>
                  <h3 className="skill-name">{skill.name}</h3>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
            ))}
          </div>

          <div className="tools-section">
            <h3>Tools & Technologies</h3>
            <div className="tools-grid">
              {tools.map((tool, index) => (
                <div key={index} className="tool-item">
                  {tool}
                </div>
              ))}
            </div>
          </div>

          <div className="soft-skills">
            <h3>Soft Skills</h3>
            <div className="soft-skills-grid">
              <div className="soft-skill-item">
                <h4>Communication & Collaboration</h4>
                <p>Strong ability to articulate ideas clearly and work effectively within cross-functional teams</p>
              </div>
              <div className="soft-skill-item">
                <h4>Adaptability</h4>
                <p>Quick to learn new technologies and adapt to dynamic project environments</p>
              </div>
              <div className="soft-skill-item">
                <h4>Time Management</h4>
                <p>Capable of prioritizing tasks and meeting tight deadlines without compromising quality</p>
              </div>
              <div className="soft-skill-item">
                <h4>Problem Solving</h4>
                <p>Analytical thinking and creative solutions for complex technical challenges</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills; 