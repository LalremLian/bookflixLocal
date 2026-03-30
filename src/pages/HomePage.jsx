import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import BookCarousel from '../components/BookCarousel';
import HowItWorks from '../components/HowItWorks';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import ParentControl from '../components/ParentControl';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col font-poppins">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
        <BookCarousel />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <Pricing />
        <ParentControl />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
