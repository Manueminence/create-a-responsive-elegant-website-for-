import React from 'react'

function OurStory() {
  return (
    <section className="py-12 bg-brown-50">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-brown-800 mb-8">Our Story</h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img src="/placeholder-story.jpg" alt="Our Story" className="rounded-lg shadow-md" />
          </div>
          <div className="md:w-1/2 md:pl-8">
            <p className="text-brown-600 mb-4">
              Founded in [Year], Boutique Chocolate has been dedicated to crafting the finest artisan chocolates using only the highest quality ingredients. Our chocolatiers have spent years perfecting their techniques to bring you a truly exceptional chocolate experience.
            </p>
            <p className="text-brown-600">
              We believe that chocolate is more than just a treat - it's an experience. That's why we take pride in every step of our chocolate-making process, from sourcing the best cocoa beans to handcrafting each piece with love and care.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurStory