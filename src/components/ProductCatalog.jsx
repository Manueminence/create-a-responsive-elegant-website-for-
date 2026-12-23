import React from 'react';

const products = [
  {
    id: 1,
    name: 'Dark Chocolate Truffles',
    description: 'Rich 70% dark chocolate truffles with a smooth ganache center.',
    price: '$18.00',
    category: 'Truffles'
  },
  {
    id: 2,
    name: 'Milk Chocolate Truffles',
    description: 'Creamy milk chocolate truffles with a hint of vanilla.',
    price: '$16.00',
    category: 'Truffles'
  },
  {
    id: 3,
    name: 'Hazelnut Praline Truffles',
    description: 'Crunchy hazelnut praline wrapped in dark chocolate.',
    price: '$20.00',
    category: 'Truffles'
  },
  {
    id: 4,
    name: '70% Dark Artisan Bar',
    description: 'Single-origin dark chocolate bar with a deep, complex flavor.',
    price: '$8.50',
    category: 'Artisan Bars'
  },
  {
    id: 5,
    name: 'Milk & Sea Salt Bar',
    description: 'Sweet milk chocolate bar topped with flaky sea salt.',
    price: '$7.50',
    category: 'Artisan Bars'
  },
  {
    id: 6,
    name: 'White Chocolate & Raspberry Bar',
    description: 'Tangy raspberry pieces embedded in creamy white chocolate.',
    price: '$8.00',
    category: 'Artisan Bars'
  },
  {
    id: 7,
    name: 'Assorted Gift Box',
    description: 'A curated selection of our finest truffles and bars.',
    price: '$35.00',
    category: 'Gift Boxes'
  },
  {
    id: 8,
    name: 'Holiday Special Box',
    description: 'Seasonal chocolates with festive flavors and decorations.',
    price: '$45.00',
    category: 'Gift Boxes'
  }
];

const ProductCatalog = () => {
  return (
    <section id="products" className="py-16 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-stone-900">Our Products</h2>
          <p className="mt-4 text-lg text-stone-600">
            Discover our handcrafted selection of chocolates, made with the finest ingredients.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="h-48 bg-stone-200 flex items-center justify-center">
                <span className="text-stone-400 text-sm">Image Placeholder</span>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">
                  {product.category}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-stone-900">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-stone-600">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-stone-900">
                    {product.price}
                  </span>
                  <button
                    className="bg-amber-700 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-amber-800 transition-colors"
                  >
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
};

export default ProductCatalog;
