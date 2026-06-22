import React, { useState, useEffect, useRef } from 'react';
import aboutImg from '../assets/about.png';

const StatCard = ({ icon, label, targetCount, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = Math.ceil(targetCount / (duration / 16));

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetCount) {
        setCount(targetCount);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, targetCount]);

  return (
    <div className="stat-card" ref={countRef}>
      <span className="stat-icon">{icon}</span>
      <h3>{count.toLocaleString()}{suffix}</h3>
      <p>{label}</p>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-image-wrapper">
        <div className="about-image-container">
          <img src={aboutImg} alt="Narpavi Fleet" />
        </div>
      </div>

      <div className="about-content">
        <span className="about-tag">About Us</span>
        <h2>Reliable Logistics Solutions for Your Business</h2>
        <p className="about-description">
          Narpavi Transport Services is a trusted logistics partner committed to delivering excellence across land, air, and sea.
          With a strong network and dedicated team, we ensure your cargo reaches its destination safely, on time, and with complete reliability.
          We believe in building long-term relationships through trust, speed, and efficiency.
        </p>

        <div className="mission-vision-grid">
          <div className="info-card">
            <span className="info-card-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
            </span>
            <h4>Our Mission</h4>
            <p>To provide fast, secure, and cost-effective transportation solutions that ensure customer satisfaction at every step of the supply chain.</p>
          </div>
          <div className="info-card">
            <span className="info-card-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /><path d="M12 2a14.5 14.5 0 0 1 0 20 14.5 14.5 0 0 1 0-20" /></svg>
            </span>
            <h4>Our Vision</h4>
            <p>To become a globally recognized logistics company known for innovation, reliability, and excellence in cargo transportation.</p>
          </div>
        </div>

        <div className="stats-grid">
          <StatCard icon={<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a2 2 0 0 0-.66-1.41L18.46 9.8a2 2 0 0 0-1.41-.55H15" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>} label="Deliveries" targetCount={1000} />
          <StatCard icon={<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>} label="Clients" targetCount={500} />
          <StatCard icon={<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>} label="Cities" targetCount={20} />
          <StatCard icon={<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>} label="Years" targetCount={15} />
        </div>
      </div>
    </section>
  );
};

export default About;
