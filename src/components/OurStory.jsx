import React from 'react';

const OurStory = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl mb-8">Our Story</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Handcrafted with Passion</h3>
            <p className="text-gray-600">Our journey began with a simple passion for creating the finest chocolates. Every piece is handcrafted using only the finest ingredients, ensuring a perfect balance of flavor and texture.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Ingredients</h3>
            <p className="text-gray-600">We source our ingredients from trusted suppliers who share our commitment to quality. From the cocoa beans to the finest sweeteners, every ingredient is carefully selected to create an exceptional chocolate experience.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;