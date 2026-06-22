import React, { useEffect, useState, useRef } from 'react';

const cities = [
  { name: "Chennai", x: 800, y: 50 },
  { name: "Salem", x: 200, y: 120 },
  { name: "Trichy", x: 800, y: 190 },
  { name: "Tiruppur", x: 200, y: 260 },
  { name: "Kanyakumari", x: 800, y: 330 },
  { name: "Madurai", x: 200, y: 400 },
  { name: "Tirunelveli", x: 800, y: 470 },
  { name: "Coimbatore", x: 500, y: 540 }
];

const Coverage = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      let progress = (viewportHeight - rect.top) / rect.height;
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const generatePath = () => {
    let d = `M ${cities[0].x} ${cities[0].y}`;
    for (let i = 1; i < cities.length; i++) {
      const prev = cities[i - 1];
      const curr = cities[i];
      const cp1y = prev.y + (curr.y - prev.y) / 2;
      const cp2y = prev.y + (curr.y - prev.y) / 2;
      d += ` C ${prev.x} ${cp1y}, ${curr.x} ${cp2y}, ${curr.x} ${curr.y}`;
    }
    return d;
  };

  const pathD = generatePath();

  const getTruckPos = () => {
    if (!pathRef.current) return { x: cities[0].x, y: cities[0].y, rotation: 0 };
    try {
      const totalLength = pathRef.current.getTotalLength();
      const point = pathRef.current.getPointAtLength(totalLength * scrollProgress);
      const nextPoint = pathRef.current.getPointAtLength(Math.min(totalLength, totalLength * scrollProgress + 5));
      const rotation = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);
      return { x: point.x, y: point.y, rotation };
    } catch (e) {
      return { x: cities[0].x, y: cities[0].y, rotation: 0 };
    }
  };

  const truckPos = getTruckPos();

  return (
    <section id="coverage" className="coverage-section" style={{ padding: '40px 10%' }} ref={sectionRef}>
      <div className="coverage-header" style={{ marginBottom: '30px' }}>
        <span className="coverage-tag" style={{ fontSize: '0.8rem' }}>Tamil Nadu & Pan-India Network</span>
        <h2 style={{ fontSize: '2.5rem' }}>From <span className="highlight">Coimbatore</span> to every corner</h2>
        <p className="coverage-desc" style={{ fontSize: '0.95rem' }}>
          Our fleet criss-crosses the country every day — connecting your shipments from south to north with reliable, tracked routes.
        </p>
      </div>

      <div className="route-container" style={{ height: '600px', maxWidth: '1000px' }}>
        <svg viewBox="0 0 1000 600" className="route-svg" preserveAspectRatio="xMidYMid meet">
          <path d={pathD} className="route-path" strokeWidth="2" />
          <path
            ref={pathRef}
            d={pathD}
            className="route-path-active"
            strokeWidth="3"
            style={{
              strokeDasharray: 4000,
              strokeDashoffset: 4000 - (4000 * scrollProgress)
            }}
          />

          {/* Truck Icon - Now follows the path rotation */}
          <g transform={`translate(${truckPos.x}, ${truckPos.y}) rotate(${truckPos.rotation})`}>
            <g transform="translate(0, -10)">
              <rect x="-18" y="-9" width="36" height="18" rx="3" fill="#007BFF" />
              <rect x="4" y="-7" width="10" height="14" rx="1.5" fill="rgba(255,255,255,0.4)" />
              <circle cx="-10" cy="11" r="4" fill="#333" />
              <circle cx="8" cy="11" r="4" fill="#333" />
              <text x="-6" y="3" fontSize="12">🚚</text>
            </g>
          </g>

          {cities.map((city, index) => {
            const isReached = scrollProgress > (index / (cities.length - 1));
            const textY = city.y - 18;

            return (
              <g key={index}>
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="7"
                  className={`city-point ${isReached ? 'active' : ''}`}
                />
                <text
                  x={city.x}
                  y={textY}
                  textAnchor="middle"
                  className={`city-label ${isReached ? 'active' : ''}`}
                  style={{ fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase' }}
                >
                  {city.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
};

export default Coverage;
