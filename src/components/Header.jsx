import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-chocolate-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Chocolate Haven</Link>
        <div className="hidden md:flex space-x-4">
          <Link to="/" className="hover:text-chocolate-200">Home</Link>
          <Link to="/products" className="hover:text-chocolate-200">Products</Link>
          <Link to="/story" className="hover:text-chocolate-200">Our Story</Link>
          <Link to="/contact" className="hover:text-chocolate-200">Contact</Link>
        </div>
        <button className="md:hidden focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default Header;