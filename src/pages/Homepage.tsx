import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductGrid from '../components/ProductGrid';
import FeaturesSection from '../components/FeaturesSection';
import Footer from '../components/Footer';

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <CategorySection />
      <ProductGrid />
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Homepage;
