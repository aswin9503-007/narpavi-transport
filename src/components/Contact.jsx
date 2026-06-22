import React from 'react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-header">
        <span className="top-title">Get In Touch</span>
        <h2>Contact Us</h2>
        <p>Have questions or need a quote? Reach out to us and we'll respond within 24 hours.</p>
      </div>

      <div className="contact-grid">
        {/* Left Side: Large Map Card */}
        <div className="contact-card map-card large-map">
          <div className="map-wrapper">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.284242686153!2d76.974444!3d11.018889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859ae55555555%3A0x2a3e36e84d43a69b!2sNarpavi%20Transport!5e0!3m2!1sen!2sin!4v1715600000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Narpavi Transport Location"
            ></iframe>
            <a 
              href="https://www.google.com/maps/dir//NARPAVI+TRANSPORT,+2XFC%2B7J5,+Omni+Bus+Stand+Road,+Doctor's+Colony,+Coimbatore,+Tamil+Nadu+641012" 
              target="_blank" 
              rel="noopener noreferrer"
              className="view-map-link"
            >
              View on Google Maps
            </a>
          </div>
        </div>

        {/* Right Side: Stacked Info and Form */}
        <div className="contact-right-stack">
          <div className="contact-card info-card">
            <h3>Contact Information</h3>
            
            <div className="info-item">
              <div className="icon">📍</div>
              <div className="info-content">
                <h4>Address</h4>
                <p>NARPAVI TRANSPORT, Omni Bus Stand Road, Doctor's Colony, Coimbatore, 641012</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon">📞</div>
              <div className="info-content">
                <h4>Phone</h4>
                <p>94864 75276</p>
              </div>
            </div>

            <div className="info-item">
              <div className="icon">📧</div>
              <div className="info-content">
                <h4>Email</h4>
                <p>narpavitransport10@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="contact-card form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email Address" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" required />
              </div>
              <div className="form-group message-group">
                <textarea rows="4" placeholder="Your Message" required></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
