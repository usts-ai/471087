import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import VelosSection from '../components/VelosSection';
import ParkingSection from '../components/ParkingSection';
import BoutiqueSection from '../components/BoutiqueSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <VelosSection />
      <ParkingSection />
      <BoutiqueSection />
      <Footer />
    </div>
  );
};

export default HomePage;
