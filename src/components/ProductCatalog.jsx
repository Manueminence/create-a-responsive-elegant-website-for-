function ProductCatalog() {
  const products = [
    { id: 1, name: 'Dark Chocolate Truffles', price: '$12.99', description: 'Decadent dark chocolate truffles with a smooth finish.' },
    { id: 2, name: 'Artisan Chocolate Bars', price: '$8.99', description: 'Handcrafted chocolate bars with premium ingredients.' },
    { id: 3, name: 'Seasonal Gift Box', price: '$24.99', description: 'A beautiful assortment of our best chocolates.' }
  ]

  return (
    <section className="py-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-brown-800 mb-8">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-brown-800 mb-2">{product.name}</h3>
              <p className="text-brown-600 mb-4">{product.description}</p>
              <p className="text-brown-800 font-bold">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductCatalog