export default function OurStory() {
  return (
    <section id="story" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1481391319762-47dff72954d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Chocolate making process"
              className="rounded-xl shadow-lg w-full h-auto"
            />
            <div className="absolute -bottom-6 -right-6 bg-amber-800 text-white p-6 rounded-xl shadow-lg hidden md:block">
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm">Years of Craftsmanship</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">Our Story</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Founded in 2010, Cocoa Luxe began with a simple passion: creating chocolates that tell a story. What started as a small home kitchen operation has grown into a beloved boutique chocolate brand, known for our commitment to quality and craftsmanship.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We source our cocoa beans directly from sustainable farms in Ecuador and Ghana, ensuring fair trade practices and the finest flavor. Each batch is carefully roasted, conched, and tempered by hand to achieve the perfect texture and taste.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              From our signature truffles to our seasonal gift boxes, every creation reflects our dedication to excellence. We believe that chocolate should be an experience, not just a treat.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-800">100%</p>
                <p className="text-sm text-gray-600">Organic</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-800">Fair</p>
                <p className="text-sm text-gray-600">Trade</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-800">Hand</p>
                <p className="text-sm text-gray-600">Made</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
