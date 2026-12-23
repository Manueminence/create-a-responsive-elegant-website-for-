import React from 'react'

function Hero() {
  return (
    <section className="bg-brown-100 py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-5xl font-bold text-brown-800 mb-4">Handcrafted Chocolate</h1>
        <p className="text-xl text-brown-600 mb-8">Experience the finest artisan chocolates</p>
        <button className="bg-brown-800 text-white px-6 py-3 rounded-lg hover:bg-brown-700">Shop Now</button>
      </div>
    </section>
  )
}

export default Hero