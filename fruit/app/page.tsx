
'use client';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import FeaturedProducts from '../components/FeaturedProducts';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose FreshFruit?</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We are committed to bringing you the freshest, highest quality fruits with unmatched service
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-leaf-line text-green-600 w-8 h-8 flex items-center justify-center"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">100% Organic</h3>
                <p className="text-gray-600">
                  All our fruits are certified organic, grown without harmful pesticides or chemicals for your health and safety.
                </p>
              </div>
              
              <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-truck-line text-blue-600 w-8 h-8 flex items-center justify-center"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Fresh Delivery</h3>
                <p className="text-gray-600">
                  Same-day delivery available in most areas. Your fruits are picked fresh and delivered within hours.
                </p>
              </div>
              
              <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-award-line text-orange-600 w-8 h-8 flex items-center justify-center"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quality Guarantee</h3>
                <p className="text-gray-600">
                  Not satisfied? We offer a 100% money-back guarantee on all products. Your satisfaction is our priority.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-green-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Start Your Healthy Journey Today</h2>
            <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
              Join thousands of happy customers who have made the switch to fresh, organic fruits delivered to their door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/products"
                className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Shop Fresh Fruits
              </Link>
              <Link 
                href="/contact"
                className="border border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
