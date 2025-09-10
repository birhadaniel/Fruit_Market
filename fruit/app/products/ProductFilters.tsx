'use client';

interface ProductFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
}

export default function ProductFilters({ 
  selectedCategory, 
  onCategoryChange, 
  sortBy, 
  onSortChange 
}: ProductFiltersProps) {
  const categories = [
    { id: 'all', name: 'All Fruits', count: 12, icon: 'ri-apple-line' },
    { id: 'berries', name: 'Berries', count: 3, icon: 'ri-heart-line' },
    { id: 'citrus', name: 'Citrus', count: 3, icon: 'ri-sun-line' },
    { id: 'tropical', name: 'Tropical', count: 3, icon: 'ri-leaf-line' },
    { id: 'tree-fruits', name: 'Tree Fruits', count: 3, icon: 'ri-plant-line' }
  ];

  const sortOptions = [
    { id: 'name', name: 'Name (A-Z)' },
    { id: 'price-low', name: 'Price (Low to High)' },
    { id: 'price-high', name: 'Price (High to Low)' },
    { id: 'rating', name: 'Highest Rated' }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Filter & Sort</h3>
      
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Categories</h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-green-100 text-green-700 border-2 border-green-500'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-2 border-transparent'
              }`}
            >
              <div className="flex items-center">
                <i className={`${category.icon} w-5 h-5 flex items-center justify-center mr-3`}></i>
                <span className="font-medium">{category.name}</span>
              </div>
              <span className={`text-sm px-2 py-1 rounded-full ${
                selectedCategory === category.id
                  ? 'bg-green-200 text-green-800'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Sort By</h4>
        <div className="space-y-2">
          {sortOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => onSortChange(option.id)}
              className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                sortBy === option.id
                  ? 'bg-green-100 text-green-700 border-2 border-green-500'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-2 border-transparent'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                  sortBy === option.id
                    ? 'border-green-500 bg-green-500'
                    : 'border-gray-300'
                }`}>
                  {sortBy === option.id && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="font-medium">{option.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      <div className="border-t pt-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Price Range</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>$1.99</span>
            <span>$8.99</span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="199"
              max="899"
              step="50"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none slider"
            />
          </div>
          <div className="text-center text-sm text-gray-600">
            All prices shown
          </div>
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t">
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <i className="ri-truck-line w-5 h-5 flex items-center justify-center text-green-600 mr-2"></i>
            <span className="font-semibold text-green-800">Free Delivery</span>
          </div>
          <p className="text-sm text-green-700">
            On orders over $25. Same-day delivery available in most areas.
          </p>
        </div>
      </div>
    </div>
  );
}