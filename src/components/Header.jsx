import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-amber-800">
              Cocoa Luxe
            </a>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-amber-800 font-medium transition-colors">Home</a>
            <a href="#products" className="text-gray-700 hover:text-amber-800 font-medium transition-colors">Products</a>
            <a href="#story" className="text-gray-700 hover:text-amber-800 font-medium transition-colors">Our Story</a>
            <a href="#contact" className="text-gray-700 hover:text-amber-800 font-medium transition-colors">Contact</a>
          </nav>
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-amber-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="px-4 pt-2 pb-3 space-y-1">
            <a href="#home" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-amber-800 hover:bg-amber-50">Home</a>
            <a href="#products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-amber-800 hover:bg-amber-50">Products</a>
            <a href="#story" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-amber-800 hover:bg-amber-50">Our Story</a>
            <a href="#contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-amber-800 hover:bg-amber-50">Contact</a>
          </nav>
        </div>
      )}
    </header>
  );
}
