
'use client';
import { useState } from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
}

const allProducts: Product[] = [
  {
    id: '1',
    name: 'Organic Strawberries',
    price: 4.99,
    originalPrice: 6.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20fresh%20organic%20strawberries%20close-up%2C%20vibrant%20red%20color%20with%20tiny%20seeds%20visible%2C%20green%20leafy%20tops%2C%20dewdrops%20on%20surface%2C%20studio%20lighting%2C%20white%20background%2C%20high%20resolution%20food%20photography%2C%20commercial%20quality%2C%20appetizing%20presentation%2C%20natural%20texture%20details&width=400&height=400&seq=strawberry-perfect&orientation=squarish',
    category: 'berries',
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
    stockCount: 45
  },
  {
    id: '2',
    name: 'Fresh Blueberries',
    price: 6.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20fresh%20blueberries%20macro%20shot%2C%20deep%20blue%20purple%20color%2C%20plump%20round%20berries%2C%20natural%20bloom%20on%20skin%2C%20scattered%20on%20white%20marble%20surface%2C%20professional%20food%20photography%2C%20detailed%20texture%2C%20commercial%20quality%2C%20studio%20lighting%2C%20appetizing%20display&width=400&height=400&seq=blueberry-perfect&orientation=squarish',
    category: 'berries',
    rating: 4.9,
    reviewCount: 89,
    inStock: true,
    stockCount: 32
  },
  {
    id: '3',
    name: 'Navel Oranges',
    price: 3.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20navel%20oranges%20close-up%2C%20bright%20orange%20skin%20with%20natural%20pores%20texture%2C%20one%20orange%20cut%20in%20half%20showing%20juicy%20segments%2C%20fresh%20citrus%20scent%20visualization%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20vibrant%20colors&width=400&height=400&seq=orange-perfect&orientation=squarish',
    category: 'citrus',
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    stockCount: 78
  },
  {
    id: '4',
    name: 'Red Apples',
    price: 4.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20red%20apples%20close-up%2C%20glossy%20crimson%20skin%20with%20natural%20shine%2C%20water%20droplets%20on%20surface%2C%20green%20leaf%20attached%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20crisp%20texture%20visible%2C%20appetizing%20presentation&width=400&height=400&seq=apple-perfect&orientation=squarish',
    category: 'tree fruits',
    rating: 4.6,
    reviewCount: 203,
    inStock: true,
    stockCount: 67
  },
  {
    id: '5',
    name: 'Bananas',
    price: 2.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20ripe%20bananas%20bunch%2C%20bright%20yellow%20color%20with%20slight%20green%20tips%2C%20natural%20curve%20shape%2C%20smooth%20skin%20texture%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20fresh%20tropical%20fruit%2C%20studio%20lighting&width=400&height=400&seq=banana-perfect&orientation=squarish',
    category: 'tropical',
    rating: 4.5,
    reviewCount: 178,
    inStock: true,
    stockCount: 89
  },
  {
    id: '6',
    name: 'Tropical Mango',
    price: 7.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20ripe%20mango%20close-up%2C%20golden%20yellow%20orange%20gradient%20skin%2C%20smooth%20texture%20with%20natural%20blush%2C%20one%20slice%20cut%20showing%20orange%20flesh%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20tropical%20fruit%20presentation&width=400&height=400&seq=mango-perfect&orientation=squarish',
    category: 'tropical',
    rating: 4.8,
    reviewCount: 134,
    inStock: true,
    stockCount: 23
  },
  {
    id: '7',
    name: 'Green Grapes',
    price: 5.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20green%20grapes%20cluster%20close-up%2C%20translucent%20green%20color%2C%20plump%20round%20grapes%2C%20natural%20bloom%20on%20skin%2C%20brown%20woody%20stem%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20detailed%20texture%2C%20fresh%20presentation&width=400&height=400&seq=grape-perfect&orientation=squarish',
    category: 'tree fruits',
    rating: 4.7,
    reviewCount: 112,
    inStock: true,
    stockCount: 54
  },
  {
    id: '8',
    name: 'Fresh Pineapple',
    price: 4.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20whole%20pineapple%20close-up%2C%20golden%20yellow%20skin%20with%20diamond%20pattern%20texture%2C%20spiky%20green%20crown%20leaves%2C%20one%20slice%20cut%20showing%20yellow%20flesh%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20tropical%20fruit%20presentation&width=400&height=400&seq=pineapple-perfect&orientation=squarish',
    category: 'tropical',
    rating: 4.6,
    reviewCount: 98,
    inStock: true,
    stockCount: 34
  },
  {
    id: '9',
    name: 'Fresh Lemons',
    price: 4.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20lemons%20close-up%2C%20bright%20yellow%20color%20with%20natural%20peel%20texture%2C%20glossy%20skin%2C%20one%20lemon%20cut%20in%20half%20showing%20juicy%20segments%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20citrus%20fruit%20presentation%2C%20studio%20lighting&width=400&height=400&seq=lemon-perfect&orientation=squarish',
    category: 'citrus',
    rating: 4.5,
    reviewCount: 87,
    inStock: true,
    stockCount: 76
  },
  {
    id: '10',
    name: 'Fresh Peaches',
    price: 5.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20ripe%20peaches%20close-up%2C%20fuzzy%20skin%20texture%2C%20peachy%20pink%20orange%20gradient%20color%2C%20natural%20blush%2C%20one%20peach%20cut%20showing%20orange%20flesh%20with%20pit%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20stone%20fruit%20presentation&width=400&height=400&seq=peach-perfect&orientation=squarish',
    category: 'tree fruits',
    rating: 4.7,
    reviewCount: 145,
    inStock: true,
    stockCount: 43
  },
  {
    id: '11',
    name: 'Fresh Kiwi',
    price: 3.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20kiwi%20fruit%20close-up%2C%20brown%20fuzzy%20exterior%20skin%2C%20one%20kiwi%20cut%20in%20half%20showing%20green%20flesh%20with%20black%20seeds%20in%20star%20pattern%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20exotic%20fruit%20presentation&width=400&height=400&seq=kiwi-perfect&orientation=squarish',
    category: 'tropical',
    rating: 4.4,
    reviewCount: 76,
    inStock: true,
    stockCount: 38
  },
  {
    id: '12',
    name: 'Fresh Cherries',
    price: 8.99,
    image: 'https://readdy.ai/api/search-image?query=Perfect%20fresh%20cherries%20close-up%2C%20deep%20red%20glossy%20skin%2C%20green%20stems%20attached%2C%20pairs%20of%20cherries%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20detailed%20texture%2C%20appetizing%20presentation%2C%20studio%20lighting&width=400&height=400&seq=cherry-perfect&orientation=squarish',
    category: 'berries',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    stockCount: 29
  }
];

interface ProductGridProps {
  category: string;
  sortBy: string;
  searchQuery: string;
}

export default function ProductGrid({ category, sortBy, searchQuery }: ProductGridProps) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showCartMessage, setShowCartMessage] = useState<string | null>(null);

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (productName: string) => {
    setShowCartMessage(productName);
    setTimeout(() => setShowCartMessage(null), 2000);
  };

  let filteredProducts = allProducts;

  if (category !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.category === category);
  }

  if (searchQuery) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  filteredProducts = filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="relative">
      {showCartMessage && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2">
          <i className="ri-check-line w-5 h-5 flex items-center justify-center"></i>
          <span>{showCartMessage} added to cart!</span>
        </div>
      )}
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
            <div className="relative aspect-square bg-gray-50">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              
              {product.originalPrice && (
                <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </div>
              )}
              
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all duration-200 cursor-pointer"
              >
                <i className={`ri-heart-${favorites.includes(product.id) ? 'fill text-red-500' : 'line text-gray-600'} w-4 h-4 flex items-center justify-center`}></i>
              </button>

              {!product.inStock && (
                <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                  <span className="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold">Out of Stock</span>
                </div>
              )}
            </div>
            
            <div className="p-5">
              <div className="mb-3">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
                
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`ri-star-${i < Math.floor(product.rating) ? 'fill' : 'line'} w-4 h-4 flex items-center justify-center ${
                          i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      ></i>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviewCount})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-green-600">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {product.inStock ? `${product.stockCount} left` : 'Out of stock'}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Link 
                  href={`/products/${product.id}`}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors text-sm whitespace-nowrap cursor-pointer"
                >
                  View Details
                </Link>
                <button 
                  onClick={() => handleAddToCart(product.name)}
                  disabled={!product.inStock}
                  className="bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed text-gray-700 p-2 rounded-lg transition-colors cursor-pointer"
                >
                  <Link href="/cart">
                    <i className="ri-shopping-cart-line w-5 h-5 flex items-center justify-center"></i>
                  </Link>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-search-line text-gray-400 w-12 h-12 flex items-center justify-center"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
}
