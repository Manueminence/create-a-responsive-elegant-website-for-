const Hero = () => {
  return (
    <section className="relative w-full h-[70vh] min-h-[480px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1483144218962-61c2a3083791?auto=format&fit=crop&w=1920&q=80"
        alt="Artisan chocolates"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-16 text-center">
        <p className="mb-4 text-xs md:text-sm uppercase tracking-[0.3em] text-amber-100">
          Boutique Chocolate House
        </p>
        <h1 className="mb-6 text-4xl md:text-6xl font-bold text-white">
          Handcrafted Chocolate, Made with Passion
        </h1>
        <p className="mb-10 max-w-2xl text-base md:text-lg text-amber-50">
          Small-batch truffles, artisan bars, and seasonal gift boxes —
          crafted from the finest ingredients and a whole lot of love.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#products"
            className="px-8 py-3 rounded-full bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors"
          >
            Explore Our Products
          </a>
          <a
            href="#story"
            className="px-8 py-3 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-black transition-colors"
          >
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
