import React from 'react'

function OurStory() {
  return (
    <section className="py-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-brown-800 mb-8">Our Story</h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img src="/images/chocolate-making.jpg" alt="Chocolate Making" className="rounded-lg shadow-md"/>
          </div>
          <div className="md:w-1/2 md:pl-8">
            <p className="text-brown-700 mb-4">
              Founded in 2010, Boutique Chocolate has been crafting premium chocolates with passion and dedication. Our journey began with a simple idea: to create the finest chocolates using only the highest quality ingredients.
            </p>
            <p className="text-brown-700 mb-4">
              From the moment we first ground our cocoa beans to the final touches on each piece, we pour our hearts into every creation. We believe that true craftsmanship shines through in every bite.
            </p>
            <p className="text-brown-700">
              Today, we continue to innovate and inspire with our unique flavors and elegant presentations. Join us on this delicious journey and experience the art of chocolate-making.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurStory