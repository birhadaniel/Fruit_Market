
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  description: string;
  nutrition: {
    calories: string;
    vitamin: string;
    fiber: string;
    sugar: string;
  };
  benefits: string[];
  inStock: boolean;
  stockCount: number;
  weight: string;
  origin: string;
  shelfLife: string;
}

const products: Product[] = [
  {
    id: '1',
    name: 'Organic Strawberries',
    price: 4.99,
    originalPrice: 6.99,
    image: 'https://readdy.ai/api/search-image?query=Fresh%20organic%20strawberries%20in%20white%20bowl%2C%20bright%20red%20color%2C%20green%20leaves%2C%20clean%20white%20background%2C%20professional%20food%20photography%2C%20detailed%20texture%2C%20appetizing%20presentation&width=800&height=600&seq=strawberry-detail&orientation=landscape',
    category: 'berries',
    rating: 4.8,
    reviewCount: 124,
    description: 'Sweet, juicy organic strawberries grown without pesticides. These premium berries are hand-picked at peak ripeness to ensure maximum flavor and nutritional value.',
    nutrition: {
      calories: '32 per 100g',
      vitamin: 'High in Vitamin C',
      fiber: '2g per 100g',
      sugar: '4.9g per 100g'
    },
    benefits: [
      'Rich in antioxidants',
      'Supports immune system',
      'Good source of folate',
      'Natural anti-inflammatory properties',
      'Promotes heart health'
    ],
    inStock: true,
    stockCount: 45,
    weight: '1 lb container',
    origin: 'California, USA',
    shelfLife: '5-7 days refrigerated'
  },
  {
    id: '2',
    name: 'Fresh Blueberries',
    price: 6.99,
    image: 'https://readdy.ai/api/search-image?query=Fresh%20organic%20blueberries%20in%20wooden%20bowl%2C%20deep%20blue%20color%2C%20plump%20berries%2C%20natural%20lighting%2C%20clean%20background%2C%20professional%20food%20photography%2C%20detailed%20texture&width=800&height=600&seq=blueberry-detail&orientation=landscape',
    category: 'berries',
    rating: 4.9,
    reviewCount: 89,
    description: 'Plump, sweet blueberries bursting with flavor and nutrients. Known as a superfood, these berries are perfect for snacking, baking, or adding to your morning cereal.',
    nutrition: {
      calories: '57 per 100g',
      vitamin: 'High in Vitamin C & K',
      fiber: '2.4g per 100g',
      sugar: '10g per 100g'
    },
    benefits: [
      'Powerful antioxidants',
      'Improves brain function',
      'Supports eye health',
      'Anti-aging properties',
      'Reduces inflammation'
    ],
    inStock: true,
    stockCount: 32,
    weight: '1 lb container',
    origin: 'Maine, USA',
    shelfLife: '7-10 days refrigerated'
  },
  {
    id: '3',
    name: 'Navel Oranges',
    price: 3.99,
    image: 'https://readdy.ai/api/search-image?query=Fresh%20navel%20oranges%20whole%20and%20sliced%2C%20bright%20orange%20color%2C%20juicy%20segments%20visible%2C%20clean%20white%20background%2C%20professional%20food%20photography%2C%20vibrant%20colors&width=800&height=600&seq=orange-detail&orientation=landscape',
    category: 'citrus',
    rating: 4.7,
    reviewCount: 156,
    description: 'Sweet and juicy navel oranges packed with vitamin C. These seedless oranges are perfect for eating fresh, juicing, or adding to salads and desserts.',
    nutrition: {
      calories: '47 per 100g',
      vitamin: 'Excellent source of Vitamin C',
      fiber: '2.4g per 100g',
      sugar: '9.4g per 100g'
    },
    benefits: [
      'Boosts immune system',
      'Rich in folate',
      'Supports collagen production',
      'Good source of potassium',
      'Natural hydration'
    ],
    inStock: true,
    stockCount: 78,
    weight: '3 lb bag',
    origin: 'Florida, USA',
    shelfLife: '2-3 weeks refrigerated'
  }
];

interface ProductDetailProps {
  productId: string;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState('description');
  const [showAddedToCart, setShowAddedToCart] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = products.find(p => p.id === productId) || products[0];

  const handleAddToCart = () => {
    setShowAddedToCart(true);
    setTimeout(() => setShowAddedToCart(false), 3000);
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stockCount) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-green-600 cursor-pointer">Home</Link>
            <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center"></i>
            <Link href="/products" className="hover:text-green-600 cursor-pointer">Products</Link>
            <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center"></i>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            {product.originalPrice && (
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Save ${(product.originalPrice - product.price).toFixed(2)}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <i
                      key={i}
                      className={`ri-star-${i < Math.floor(product.rating) ? 'fill' : 'line'} w-5 h-5 flex items-center justify-center ${
                        i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    ></i>
                  ))}
                  <span className="ml-2 text-gray-600">({product.reviewCount} reviews)</span>
                </div>
                
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="cursor-pointer"
                >
                  <i className={`ri-heart-${isFavorite ? 'fill text-red-500' : 'line text-gray-400'} w-6 h-6 flex items-center justify-center`}></i>
                </button>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-green-600">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                )}
                <span className="text-sm text-gray-600">per {product.weight}</span>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
                {product.inStock && (
                  <span className="text-sm text-gray-600">
                    Only {product.stockCount} left in stock
                  </span>
                )}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <i className="ri-subtract-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                  <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockCount}
                    className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                </div>
                
                <span className="text-gray-600">
                  Total: <span className="font-semibold text-gray-900">${(product.price * quantity).toFixed(2)}</span>
                </span>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-shopping-cart-line w-5 h-5 flex items-center justify-center inline mr-2"></i>
                  Add to Cart
                </button>
                
                <button className="px-6 py-3 border border-green-600 text-green-600 hover:bg-green-50 rounded-lg transition duration-200 whitespace-nowrap cursor-pointer">
                  <i className="ri-heart-line w-5 h-5 flex items-center justify-center"></i>
                </button>
              </div>

              {showAddedToCart && (
                <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-lg text-center">
                  Successfully added to cart!
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-900">Origin:</span>
                  <span className="ml-2 text-gray-600">{product.origin}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Shelf Life:</span>
                  <span className="ml-2 text-gray-600">{product.shelfLife}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Weight:</span>
                  <span className="ml-2 text-gray-600">{product.weight}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Category:</span>
                  <span className="ml-2 text-gray-600 capitalize">{product.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mb-16">
          <div className="border-b mb-8">
            <nav className="flex space-x-8">
              {['description', 'nutrition', 'benefits'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize whitespace-nowrap cursor-pointer ${
                    selectedTab === tab
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="max-w-4xl">
            {selectedTab === 'description' && (
              <div>
                <h3 className="text-2xl font-semibold mb-4">Product Description</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>
            )}

            {selectedTab === 'nutrition' && (
              <div>
                <h3 className="text-2xl font-semibold mb-4">Nutritional Information</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">{product.nutrition.calories}</div>
                    <div className="text-sm text-gray-600">Calories</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">{product.nutrition.fiber}</div>
                    <div className="text-sm text-gray-600">Fiber</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">{product.nutrition.sugar}</div>
                    <div className="text-sm text-gray-600">Natural Sugar</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-green-600 mb-2">{product.nutrition.vitamin}</div>
                    <div className="text-sm text-gray-600">Vitamins</div>
                  </div>
                </div>
              </div>
            )}

            {selectedTab === 'benefits' && (
              <div>
                <h3 className="text-2xl font-semibold mb-4">Health Benefits</h3>
                <ul className="space-y-3">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <i className="ri-check-line w-5 h-5 flex items-center justify-center text-green-600 mt-0.5"></i>
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3).map((relatedProduct) => (
              <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`} className="cursor-pointer">
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-square bg-gray-100">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-600">${relatedProduct.price}</span>
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-star-fill w-4 h-4 flex items-center justify-center text-yellow-400 mr-1"></i>
                        {relatedProduct.rating}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
