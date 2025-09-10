'use client';
import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  inStock: boolean;
  category: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Organic Strawberries',
      price: 4.99,
      image: 'https://readdy.ai/api/search-image?query=Perfect%20fresh%20organic%20strawberries%20close-up%2C%20vibrant%20red%20color%20with%20tiny%20seeds%20visible%2C%20green%20leafy%20tops%2C%20dewdrops%20on%20surface%2C%20studio%20lighting%2C%20white%20background%2C%20high%20resolution%20food%20photography%2C%20commercial%20quality%2C%20appetizing%20presentation%2C%20natural%20texture%20details&width=300&height=200&seq=cart-strawberry&orientation=landscape',
      quantity: 2,
      inStock: true,
      category: 'berries'
    },
    {
      id: '3',
      name: 'Navel Oranges',
      price: 3.99,
      image: 'https://readdy.ai/api/search-image?query=Perfect%20navel%20oranges%20close-up%2C%20bright%20orange%20skin%20with%20natural%20pores%20texture%2C%20one%20orange%20cut%20in%20half%20showing%20juicy%20segments%2C%20fresh%20citrus%20scent%20visualization%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20vibrant%20colors&width=300&height=200&seq=cart-orange&orientation=landscape',
      quantity: 1,
      inStock: true,
      category: 'citrus'
    },
    {
      id: '6',
      name: 'Tropical Mango',
      price: 7.99,
      image: 'https://readdy.ai/api/search-image?query=Perfect%20ripe%20mango%20close-up%2C%20golden%20yellow%20orange%20gradient%20skin%2C%20smooth%20texture%20with%20natural%20blush%2C%20one%20slice%20cut%20showing%20orange%20flesh%2C%20white%20background%2C%20professional%20food%20photography%2C%20commercial%20quality%2C%20tropical%20fruit%20presentation&width=300&height=200&seq=cart-mango&orientation=landscape',
      quantity: 1,
      inStock: true,
      category: 'tropical'
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(items => items.filter(item => item.id !== id));
    } else {
      setCartItems(items => 
        items.map(item => 
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'fresh10') {
      setPromoApplied(true);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal > 50 ? 0 : 4.99;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shipping + tax;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-4">Shopping Cart</h1>
            <p className="text-xl text-green-100">Review your fresh fruit selection</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {cartItems.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Cart Items ({cartItems.length})</h2>
                
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-6">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 rounded-lg object-cover object-top flex-shrink-0"
                        />
                        
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.name}</h3>
                          <p className="text-gray-600 capitalize text-sm mb-3">{item.category} fruit</p>
                          <div className="flex items-center space-x-4">
                            <span className="text-xl font-bold text-green-600">${item.price}</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              item.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {item.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-gray-100 cursor-pointer"
                            >
                              <i className="ri-subtract-line w-4 h-4 flex items-center justify-center"></i>
                            </button>
                            <span className="px-4 py-2 min-w-[60px] text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-gray-100 cursor-pointer"
                            >
                              <i className="ri-add-line w-4 h-4 flex items-center justify-center"></i>
                            </button>
                          </div>
                          
                          <div className="text-right min-w-[80px]">
                            <div className="text-lg font-semibold text-gray-900">
                              ${(item.price * item.quantity).toFixed(2)}
                            </div>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                          >
                            <i className="ri-delete-bin-line w-5 h-5 flex items-center justify-center"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Continue Shopping */}
                <div className="mt-8">
                  <Link 
                    href="/products"
                    className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium cursor-pointer"
                  >
                    <i className="ri-arrow-left-line w-5 h-5 flex items-center justify-center"></i>
                    <span>Continue Shopping</span>
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-xl p-6 sticky top-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
                  
                  {/* Promo Code */}
                  <div className="mb-6">
                    <div className="flex space-x-2 mb-2">
                      <input
                        type="text"
                        placeholder="Enter promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                      />
                      <button
                        onClick={applyPromoCode}
                        className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm whitespace-nowrap cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoApplied && (
                      <div className="text-green-600 text-sm">✓ FRESH10 applied - 10% off!</div>
                    )}
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                    </div>
                    
                    {promoApplied && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount (10%)</span>
                        <span>-${discount.toFixed(2)}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Shipping {subtotal > 50 && <span className="text-green-600 text-sm">(Free over $50)</span>}
                      </span>
                      <span className="text-gray-900">${shipping.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="text-gray-900">${tax.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-green-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                  
                  <div className="mt-4 text-center">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                      <i className="ri-shield-check-line w-4 h-4 flex items-center justify-center"></i>
                      <span>Secure checkout guaranteed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Empty Cart */
            <div className="text-center py-16">
              <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <i className="ri-shopping-cart-line text-gray-400 w-16 h-16 flex items-center justify-center"></i>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
              <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
                Start adding some fresh fruits to your cart to see them here
              </p>
              <Link 
                href="/products"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Shop Fresh Fruits
              </Link>
            </div>
          )}
        </div>

        {/* Checkout Modal */}
        {showCheckout && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-green-600 w-8 h-8 flex items-center justify-center"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Checkout Process</h3>
                <p className="text-gray-600 mb-6">
                  Your order total is <span className="font-semibold text-green-600">${total.toFixed(2)}</span>
                </p>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowCheckout(false)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Continue to Payment
                  </button>
                  <button
                    onClick={() => setShowCheckout(false)}
                    className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Back to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}