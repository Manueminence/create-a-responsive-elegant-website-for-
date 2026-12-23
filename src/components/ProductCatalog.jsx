import React from 'react';

const products = [
  {
    id: 1,
    name: 'Dark Chocolate Truffles',
    description: 'Decadent dark chocolate truffles with a smooth finish.',
    price: '$12.99',
    image: '/images/truffles.jpg'
  },
  {
    id: 2,
    name: 'Artisan Chocolate Bars',
    description: 'Handcrafted chocolate bars with a variety of flavors.',
    price: '$8.99',
    image: '/images/bars.jpg'
  },
  {
    id: 3,
    name: 'Seasonal Gift Box',
    description: 'A beautiful gift box filled with our finest chocolates.',
    price: '$24.99',
    image: '/images/gift-box.jpg'
  }
];

const ProductCatalog = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-chocolate-800 mb-8 text-center">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
              <div className="p-4">
                <h3 className="text-xl font-bold text-chocolate-800 mb-2">{product.name}</h3>
                <p className="text-chocolate-600 mb-4">{product.description}</p>
                <p className="text-chocolate-800 font-bold">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;