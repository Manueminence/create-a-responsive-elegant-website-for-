import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import OurStory from './components/OurStory';
import ContactForm from './components/ContactForm';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-chocolate-50">
        <Header />
        <Routes>
          <Route path="/" element={<><Hero /><ProductCatalog /></>} />
          <Route path="/products" element={<ProductCatalog />} />
          <Route path="/story" element={<OurStory />} />
          <Route path="/contact" element={<ContactForm />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;