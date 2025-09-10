'use client';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductGrid from './ProductGrid';
import ProductFilters from './ProductFilters';
import { useState } from 'react';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-4">Fresh Fruits Collection</h1>
              <p className="text-xl text-green-100 mb-8">
                Discover our premium selection of organic, locally-sourced fruits picked at perfect ripeness
              </p>
              
              <div className="max-w-md mx-auto relative">
                <input
                  type="text"
                  placeholder="Search for your favorite fruits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30 text-lg"
                />
                <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5 flex items-center justify-center"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/4">
              <ProductFilters 
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            </div>
            
            <div className="lg:w-3/4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === 'all' ? 'All Products' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Fruits`}
                </h2>
                <div className="text-gray-600">
                  Showing fresh, organic produce
                </div>
              </div>
              
              <ProductGrid 
                category={selectedCategory}
                sortBy={sortBy}
                searchQuery={searchQuery}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}