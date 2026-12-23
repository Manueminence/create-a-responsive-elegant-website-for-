import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-brown-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">Boutique Chocolate</Link>
        <div className="hidden md:flex space-x-4">
          <Link to="/products" className="hover:text-brown-200">Products</Link>
          <Link to="/story" className="hover:text-brown-200">Our Story</Link>
          <Link to="/contact" className="hover:text-brown-200">Contact</Link>
        </div>
        <button className="md:hidden">☰</button>
      </nav>
    </header>
  )
}

export default Header