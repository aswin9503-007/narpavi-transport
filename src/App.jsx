import React from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import About from './components/About';
import Services from './components/Services';
import ServiceStrip from './components/ServiceStrip';
import Coverage from './components/Coverage';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <HeroSlider />
        <About />
        <Services />
        <ServiceStrip />
        <Coverage />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
