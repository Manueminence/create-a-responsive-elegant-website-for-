import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-brown-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Boutique Chocolate</Link>
        <div className="space-x-4">
          <Link to="/products" className="hover:text-brown-200">Products</Link>
          <Link to="/story" className="hover:text-brown-200">Our Story</Link>
          <Link to="/contact" className="hover:text-brown-200">Contact</Link>
        </div>
      </nav>
    </header>
  )
}

export default Header