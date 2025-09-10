'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-green-600 mb-4" style={{ fontFamily: 'Pacifico, serif' }}>
              FreshFruit
            </div>
            <p className="text-gray-600 mb-4">
              Fresh, organic fruits delivered to your doorstep. Quality guaranteed.
            </p>
            <div className="flex space-x-4">
              <i className="ri-facebook-fill w-6 h-6 flex items-center justify-center text-gray-400 hover:text-green-600 cursor-pointer transition-colors"></i>
              <i className="ri-twitter-fill w-6 h-6 flex items-center justify-center text-gray-400 hover:text-green-600 cursor-pointer transition-colors"></i>
              <i className="ri-instagram-fill w-6 h-6 flex items-center justify-center text-gray-400 hover:text-green-600 cursor-pointer transition-colors"></i>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-gray-600 hover:text-green-600 cursor-pointer">All Products</Link></li>
              <li><Link href="/categories/tropical" className="text-gray-600 hover:text-green-600 cursor-pointer">Tropical Fruits</Link></li>
              <li><Link href="/categories/berries" className="text-gray-600 hover:text-green-600 cursor-pointer">Berries</Link></li>
              <li><Link href="/categories/citrus" className="text-gray-600 hover:text-green-600 cursor-pointer">Citrus</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-gray-600 hover:text-green-600 cursor-pointer">Contact Us</Link></li>
              <li><Link href="/shipping" className="text-gray-600 hover:text-green-600 cursor-pointer">Shipping Info</Link></li>
              <li><Link href="/returns" className="text-gray-600 hover:text-green-600 cursor-pointer">Returns</Link></li>
              <li><Link href="/faq" className="text-gray-600 hover:text-green-600 cursor-pointer">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact Info</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-600">
                <i className="ri-phone-line w-4 h-4 flex items-center justify-center mr-2"></i>
                (555) 123-4567
              </li>
              <li className="flex items-center text-gray-600">
                <i className="ri-mail-line w-4 h-4 flex items-center justify-center mr-2"></i>
                info@freshfruit.com
              </li>
              <li className="flex items-start text-gray-600">
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center mr-2 mt-1"></i>
                123 Fresh Street, Garden City, GC 12345
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-gray-600">
            © 2024 FreshFruit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}