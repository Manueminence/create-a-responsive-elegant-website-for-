export default function OurStory() {
  return (
    <section id="story" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1511381939415-e44015466834?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
              alt="Chocolate making process"
              className="rounded-xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-6 -right-6 bg-amber-800 text-white p-6 rounded-lg shadow-lg hidden md:block">
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm">Years of Craftsmanship</p>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-900 mb-6">
              Our Story
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              What began as a passion project in a small kitchen has grown into a beloved boutique chocolate brand. 
              We believe that every piece of chocolate should be a moment of pure indulgence.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our master chocolatiers source only the finest cocoa beans from sustainable farms, 
              ensuring that each bar, truffle, and gift box meets our exacting standards of quality and flavor.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              From bean to bar, we control every step of the process, allowing us to create unique 
              flavor profiles that surprise and delight our customers.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="bg-amber-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-900">Premium Ingredients</h4>
                  <p className="text-sm text-gray-600">Only the finest cocoa</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-amber-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-900">Handcrafted</h4>
                  <p className="text-sm text-gray-600">Made with love</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
