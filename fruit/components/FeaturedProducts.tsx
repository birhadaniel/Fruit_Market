
'use client';
import Link from 'next/link';

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: 'Organic Strawberries',
      price: 4.99,
      unit: '/lb',
      image: 'Perfect fresh organic strawberries close-up, vibrant red color with tiny seeds visible, green leafy tops, dewdrops on surface, studio lighting, white background, high resolution food photography, commercial quality, appetizing presentation, natural texture details',
      category: 'berries'
    },
    {
      id: 2,
      name: 'Sweet Oranges',
      price: 3.49,
      unit: '/lb',
      image: 'Perfect navel oranges close-up, bright orange skin with natural pores texture, one orange cut in half showing juicy segments, fresh citrus scent visualization, white background, professional food photography, commercial quality, vibrant colors',
      category: 'citrus'
    },
    {
      id: 3,
      name: 'Tropical Mango',
      price: 2.99,
      unit: '/each',
      image: 'Perfect ripe mango close-up, golden yellow orange gradient skin, smooth texture with natural blush, one slice cut showing orange flesh, white background, professional food photography, commercial quality, tropical fruit presentation',
      category: 'tropical'
    },
    {
      id: 4,
      name: 'Fresh Blueberries',
      price: 6.99,
      unit: '/container',
      image: 'Perfect fresh blueberries macro shot, deep blue purple color, plump round berries, natural bloom on skin, scattered on white marble surface, professional food photography, detailed texture, commercial quality, studio lighting, appetizing display',
      category: 'berries'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our hand-picked selection of the freshest, most delicious fruits available today
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28product.image%29%7D&width=300&height=200&seq=featured${product.id}&orientation=landscape`}
                  alt={product.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <button className="bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-colors">
                    <i className="ri-heart-line w-4 h-4 flex items-center justify-center text-gray-600 hover:text-red-500"></i>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-green-600">
                    ${product.price}{product.unit}
                  </span>
                  <span className="text-sm text-gray-500 capitalize bg-gray-100 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <Link 
                    href={`/products/${product.id}`}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Details
                  </Link>
                  <Link href="/cart">
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors">
                      <i className="ri-shopping-cart-line w-5 h-5 flex items-center justify-center"></i>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            href="/products"
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
