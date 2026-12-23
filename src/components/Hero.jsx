import React from 'react';

const Hero = () => {
  return (
    <section className="bg-chocolate-100 py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold text-chocolate-800 mb-4">Indulge in the Finest Chocolates</h1>
        <p className="text-xl text-chocolate-600 mb-8">Handcrafted with love and premium ingredients</p>
        <button className="bg-chocolate-800 text-white px-6 py-3 rounded-full hover:bg-chocolate-700 transition duration-300">Explore Our Collection</button>
      </div>
    </section>
  );
};

export default Hero;