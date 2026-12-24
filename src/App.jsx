import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import OurStory from './components/OurStory';
import ContactForm from './components/ContactForm';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <ProductCatalog />
        <OurStory />
        <ContactForm />
      </main>
      <footer className="bg-amber-900 text-amber-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Cocoa &amp; Craft. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
