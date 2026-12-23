import React from 'react';

const OurStory = () => {
  return (
    <section className="bg-chocolate-50 py-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-chocolate-800 mb-8 text-center">Our Story</h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img src="/images/chocolate-making.jpg" alt="Chocolate Making" className="rounded-lg shadow-md"/>
          </div>
          <div className="md:w-1/2 md:pl-8">
            <p className="text-chocolate-600 mb-4">Founded in 2010, Chocolate Haven has been dedicated to crafting the finest chocolates using only the highest quality ingredients. Our chocolatiers have over 20 years of experience in the chocolate-making industry.</p>
            <p className="text-chocolate-600 mb-4">We believe that every chocolate should be a work of art, and we take pride in our attention to detail and commitment to excellence. From sourcing the best cocoa beans to handcrafting each piece, we ensure that every bite is a delightful experience.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;