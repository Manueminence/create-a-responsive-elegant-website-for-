import products from '../data/products.json';

export default function ProductCatalog() {
  const categories = ['All', 'Truffles', 'Artisan Bars', 'Gift Boxes'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-16 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">Our Collection</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our handcrafted chocolates, each made with premium ingredients and attention to detail.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-300 ${
                activeCategory === cat
                  ? 'bg-amber-800 text-white'
                  : 'bg-white text-amber-800 hover:bg-amber-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">{product.category}</span>
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-amber-900">${product.price.toFixed(2)}</span>
                  <button className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium py-2 px-4 rounded-full transition-colors duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
