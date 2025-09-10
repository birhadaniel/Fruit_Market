'use client';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section 
      className="relative h-96 flex items-center justify-start text-white overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Fresh%20organic%20fruits%20arrangement%20on%20natural%20wooden%20background%20with%20soft%20green%20lighting%2C%20colorful%20strawberries%20oranges%20apples%20bananas%20grapes%2C%20rustic%20farm%20style%2C%20healthy%20lifestyle%2C%20vibrant%20colors%2C%20organic%20market%20atmosphere%2C%20natural%20textures&width=1200&height=400&seq=hero1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container mx-auto px-4 relative z-10 w-full">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Fresh Fruits
            <br />
            <span className="text-green-300">Delivered Daily</span>
          </h1>
          <p className="text-xl mb-8 text-gray-100">
            Experience the finest selection of organic, locally-sourced fruits delivered straight to your door. Pure freshness, guaranteed quality.
          </p>
          <div className="flex space-x-4">
            <Link 
              href="/products"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Shop Now
            </Link>
            <Link 
              href="/about"
              className="border border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}