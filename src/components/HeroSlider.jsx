import React, { useState, useEffect } from 'react';
import TrackingBar from './TrackingBar';
import hero1 from '../assets/hero1.png';
import hero2 from '../assets/hero2.png';
import hero3 from '../assets/hero3.png';
import hero4 from '../assets/hero4.png';
import hero5 from '../assets/hero5.png';

const HeroSlider = () => {
  const images = [hero1, hero2, hero3, hero4, hero5];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="hero-container" id="home">
      {images.map((img, index) => (
        <div
          key={index}
          className={`hero-slide ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        ></div>
      ))}
      
      <div className="hero-overlay">
        <div className="hero-content">
          {/* Top Badge */}
          <div className="hero-badge">
            <span className="badge-icon">🚚</span>
            <span className="badge-text">India's Trusted Cargo Partner</span>
          </div>

          <div className="hero-text">
            <h1 className="hero-heading">
              <span className="white">Fast & Reliable</span>
              <span className="blue">Cargo Transportation</span>
            </h1>
            <p className="hero-subtext">
              Delivering excellence across land, air & sea with trust. Your cargo, our commitment.
            </p>
          </div>

          <TrackingBar />

          <button className="get-started-btn" onClick={() => handleScroll('services')}>
            Get Started <span className="arrow">→</span>
          </button>
        </div>

        {/* Slide Indicators & Scroll Hint */}
        <div className="hero-navigation">
          <div className="hero-indicators">
            {images.map((_, index) => (
              <div 
                key={index} 
                className={`indicator-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              ></div>
            ))}
          </div>
          <div className="scroll-hint">
            <span>SCROLL</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
