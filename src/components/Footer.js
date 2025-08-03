import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Portfolio</h3>
            <p>Creating amazing digital experiences with passion and creativity.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home').scrollIntoView({ behavior: 'smooth' }); }}>Home</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); }}>About</a></li>
              <li><a href="#skills" onClick={(e) => { e.preventDefault(); document.getElementById('skills').scrollIntoView({ behavior: 'smooth' }); }}>Skills</a></li>
              <li><a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); }}>Projects</a></li>
            </ul>
          </div>
          
                      <div className="footer-section">
              <h4>Contact</h4>
              <ul>
                <li>📧 mayanksundriyal97@gmail.com</li>
                <li>📱 +91-9897234279</li>
                <li>📍 Dehradun, India</li>
              </ul>
            </div>
          
                      <div className="footer-section">
              <h4>Follow Me</h4>
              <div className="social-links">
                <a href="https://github.com/mayank98970" target="_blank" rel="noopener noreferrer">📱 GitHub</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">💼 LinkedIn</a>
              </div>
            </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Mayank Sundriyal. All rights reserved.</p>
          <button className="scroll-to-top" onClick={scrollToTop}>
            ↑ Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 