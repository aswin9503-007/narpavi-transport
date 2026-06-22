import React from 'react';
import chennaiImg from '../assets/chennai.png';
import coimbatoreImg from '../assets/coimbatore.png';
import maduraiImg from '../assets/madurai.png';
import tiruppurImg from '../assets/tiruppur.png';
import tirunelveliImg from '../assets/tirunelveli.png';
import salemImg from '../assets/salem.png';
import kanyakumariImg from '../assets/kanyakumari.png';
import trichyImg from '../assets/trichy.png';

const serviceData = [
  {
    title: "Chennai Logistics Service",
    desc: "Connecting the hub of South India with premium freight and ocean cargo solutions.",
    img: chennaiImg
  },
  {
    title: "Coimbatore Logistics Service",
    desc: "Powering the Manchester of South India with reliable industrial and textile logistics.",
    img: coimbatoreImg
  },
  {
    title: "Madurai Logistics Service",
    desc: "Efficient parcel and distribution services across the cultural capital and beyond.",
    img: maduraiImg
  },
  {
    title: "Tiruppur Logistics Service",
    desc: "Specialized textile logistics and express shipping for India's leading garment hub.",
    img: tiruppurImg
  },
  {
    title: "Tirunelveli Logistics Service",
    desc: "Seamless transportation and warehousing solutions for the Southern gateway.",
    img: tirunelveliImg
  },
  {
    title: "Salem Logistics Service",
    desc: "Strategic logistics and supply chain management for the central commercial city.",
    img: salemImg
  },
  {
    title: "Kanyakumari Logistics Service",
    desc: "Reliable distribution network reaching the southernmost tip with speed and trust.",
    img: kanyakumariImg
  },
  {
    title: "Trichy Logistics Service",
    desc: "Centrally located logistics hub offering express freight and parcel delivery.",
    img: trichyImg
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-left">
        <h2>
          <span className="blue">Regional</span> <br />
          <span className="black">Coverage,</span> <br />
          <span className="blue">City by City.</span>
        </h2>
        <p>Specialized logistics solutions across major cities, ensuring local expertise and global standards.</p>
        <div className="line"></div>
      </div>

      <div className="services-grid">
        {serviceData.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-card-img">
              <img src={service.img} alt={service.title} loading="lazy" />
            </div>
            <div className="service-card-info">
              <div className="service-card-text">
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
