import { useState, useEffect } from 'react'
import productsData from '../data/products.json'

function ProductCatalog() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    setProducts(productsData)
  }, [])

  return (
    <section className="p-8">
      <h2 className="text-3xl font-bold mb-6">Our Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg overflow-hidden shadow-lg">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p className="text-brown-600 mt-2">{product.description}</p>
              <p className="text-lg font-bold mt-4">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductCatalog
