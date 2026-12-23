import React, { useState, useEffect } from 'react'

function ProductCatalog() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    // Fetch products from JSON file
    fetch('/data/products.json')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(error => console.error('Error fetching products:', error))
  }, [])

  return (
    <section className="py-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-brown-800 mb-8">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
              <div className="p-4">
                <h3 className="text-xl font-bold text-brown-800 mb-2">{product.name}</h3>
                <p className="text-brown-600 mb-4">{product.description}</p>
                <p className="text-brown-800 font-bold">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductCatalog