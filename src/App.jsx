import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import OurStory from './components/OurStory';
import ContactForm from './components/ContactForm';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/products" element={<ProductCatalog />} />
            <Route path="/story" element={<OurStory />} />
            <Route path="/contact" element={<ContactForm />} />
          </Routes>
        </main>
        <footer className="bg-amber-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-amber-200">&copy; {new Date().getFullYear()} Cocoa Luxe. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}