import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container footer-content">
        <span className="footer-logo">
          {portfolioData.personalInfo.name}
        </span>
        <p className="footer-text">
          &copy; {currentYear} | All Rights Reserved. Designed & Developed with ❤️
        </p>
      </div>
    </footer>
  );
};

export default Footer;
