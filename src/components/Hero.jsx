export default function Hero() {
  return (
    <section id="home" className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-950">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1548907040-4baa42d10919?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
      </div>
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Indulge in Artisan Chocolate Crafted with Love
        </h1>
        <p className="text-lg md:text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
          Discover our collection of handcrafted chocolates made from the finest ingredients, perfect for gifting or treating yourself.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#products"
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300 shadow-lg"
          >
            Explore Products
          </a>
          <a
            href="#story"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-amber-900 font-semibold py-3 px-8 rounded-full transition-colors duration-300"
          >
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
}
