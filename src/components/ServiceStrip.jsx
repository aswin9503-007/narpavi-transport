import React from 'react';

const items = [
  "Parcel", "Warehouse", "Courier", "Shifting", 
  "Travel", "Pan India", "On Time", "Secure"
];

const ServiceStrip = () => {
  // Use two sets of items for a perfect seamless loop
  const displayItems = [...items, ...items];

  return (
    <div className="service-strip">
      <div className="marquee-content">
        {displayItems.map((item, index) => (
          <div className="marquee-item" key={index}>
            <span className="marquee-dot"></span>
            <span className="marquee-text">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceStrip;
