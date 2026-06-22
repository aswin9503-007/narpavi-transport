import React from 'react';
import logoImg from '../assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="main-footer">
      <div className="footer-grid">
        {/* Column 1: Company Info */}
        <div className="footer-col footer-brand">
          <div className="logo-wrapper">
            <img src={logoImg} alt="Narpavi Transport" className="footer-logo" />
          </div>
          <p>
            Your trusted partner in cargo transportation, delivering across Tamilnadu with speed, safety, and reliability.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        {/* Column 2: Quick Links */}
        <div className="footer-col footer-quick-links">
          <h3>Quick Links</h3>
          <ul className="footer-quick-grid">
            <li><a href="#home" onClick={(e) => { e.preventDefault(); handleScroll('home'); }}>Home</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); handleScroll('about'); }}>About</a></li>
            <li><a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('services'); }}>Services</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleScroll('contact'); }}>Contact</a></li>
          </ul>
        </div>

        {/* Column 3: Our Services */}
        <div className="footer-col footer-services">
          <h3>Our Services</h3>
          <ul className="footer-services-grid">
            <li><a href="#services">Chennai</a></li>
            <li><a href="#services">Salem</a></li>
            <li><a href="#services">Madurai</a></li>
            <li><a href="#services">Coimbatore</a></li>
            <li><a href="#services">Tirunelveli</a></li>
            <li><a href="#services">Tiruppur</a></li>
            <li><a href="#services">Trichy</a></li>
            <li><a href="#services">Kanyakumari</a></li>
          </ul>
        </div>

        {/* Column 4: Get in Touch */}
        <div className="footer-col">
          <h3>Get in Touch</h3>
          <div className="footer-contact-info">
            <div className="footer-contact-item">
              <span className="icon">📍</span>
              <p>Coimbatore, Tamil Nadu 641012</p>
            </div>
            <div className="footer-contact-item">
              <span className="icon">📞</span>
              <p>94864 75276</p>
            </div>
            <div className="footer-contact-item">
              <span className="icon">🕒</span>
              <p>Mon – Sat: 8AM – 8PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{currentYear} © Narpavi Transport</p>
        <div className="powered-by">
          <p>Powered by <a href="https://www.kaarcargo.com/" target="_blank" rel="noopener noreferrer">KaarCargo</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
