import React from 'react'

function Hero() {
  return (
    <section className="bg-cover bg-center h-screen" style={{backgroundImage: "url('/images/hero-bg.jpg')"}}>
      <div className="container mx-auto h-full flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Indulge in Luxury</h1>
          <p className="text-xl mb-8">Handcrafted chocolates made with passion and premium ingredients</p>
          <button className="bg-brown-800 text-white px-6 py-3 rounded-lg hover:bg-brown-700">Explore Our Collection</button>
        </div>
      </div>
    </section>
  )
}

export default Hero