// components/Sidebar.jsx
import React, { useState } from 'react';
import { 
  XIcon,
  HomeIcon,
  BookOpenIcon,
  AcademicCapIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  UsersIcon,
  ShoppingBagIcon,
  TagIcon,
  FilterIcon,
  ChevronDownIcon,
  ChevronRightIcon
} from '@heroicons/react/outline';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const [expandedCategories, setExpandedCategories] = useState([]);

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const productCategories = [
    {
      id: 1,
      name: 'Kelas Online',
      icon: <VideoCameraIcon className="w-5 h-5" />,
      subcategories: ['Pemrograman', 'Desain', 'Marketing', 'Bisnis']
    },
    {
      id: 2,
      name: 'E-Book',
      icon: <BookOpenIcon className="w-5 h-5" />,
      subcategories: ['Teknologi', 'Bisnis', 'Pengembangan Diri', 'Pendidikan']
    },
    {
      id: 3,
      name: 'Template',
      icon: <DocumentTextIcon className="w-5 h-5" />,
      subcategories: ['Website', 'Presentasi', 'Dokumen', 'Design']
    },
    {
      id: 4,
      name: 'Tools',
      icon: <AcademicCapIcon className="w-5 h-5" />,
      subcategories: ['Software', 'Plugin', 'Script', 'Utilities']
    }
  ];

  const filters = [
    { id: 1, name: 'Harga Terendah', value: 'price_low' },
    { id: 2, name: 'Harga Tertinggi', value: 'price_high' },
    { id: 3, name: 'Rating Tertinggi', value: 'rating_high' },
    { id: 4, name: 'Terbaru', value: 'newest' },
    { id: 5, name: 'Terlaris', value: 'best_seller' }
  ];

  const priceRanges = [
    { id: 1, label: 'Rp 0 - Rp 100.000', min: 0, max: 100000 },
    { id: 2, label: 'Rp 100.000 - Rp 500.000', min: 100000, max: 500000 },
    { id: 3, label: 'Rp 500.000 - Rp 1.000.000', min: 500000, max: 1000000 },
    { id: 4, label: '> Rp 1.000.000', min: 1000000, max: null }
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full bg-white shadow-xl z-50 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0 lg:w-64
        w-64 overflow-y-auto
      `}>
        
        {/* Sidebar Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">Filter Produk</h2>
            <button
              onClick={closeSidebar}
              className="p-1 rounded-lg hover:bg-gray-100 lg:hidden"
            >
              <XIcon className="w-6 h-6" />
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Temukan produk yang sesuai dengan kebutuhan Anda
          </p>
        </div>

        {/* Categories Section */}
        <div className="p-4 border-b">
          <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
            <ShoppingBagIcon className="w-5 h-5 mr-2" />
            Kategori Produk
          </h3>
          <div className="space-y-2">
            {productCategories.map(category => (
              <div key={category.id} className="border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50"
                >
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">{category.icon}</span>
                    <span className="font-medium">{category.name}</span>
                  </div>
                  {expandedCategories.includes(category.id) ? (
                    <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronRightIcon className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                {expandedCategories.includes(category.id) && (
                  <div className="pl-10 pr-3 pb-3">
                    {category.subcategories.map((sub, index) => (
                      <label key={index} className="flex items-center py-1 cursor-pointer">
                        <input
                          type="checkbox"
                          className="rounded text-blue-600 mr-2"
                        />
                        <span className="text-sm text-gray-600">{sub}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div className="p-4 border-b">
          <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
            <FilterIcon className="w-5 h-5 mr-2" />
            Urutkan Berdasarkan
          </h3>
          <div className="space-y-2">
            {filters.map(filter => (
              <label key={filter.id} className="flex items-center py-2 cursor-pointer">
                <input
                  type="radio"
                  name="sort"
                  value={filter.value}
                  className="w-4 h-4 text-blue-600 mr-3"
                />
                <span className="text-gray-700">{filter.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="p-4 border-b">
          <h3 className="font-semibold text-gray-700 mb-3">Rentang Harga</h3>
          <div className="space-y-2">
            {priceRanges.map(range => (
              <label key={range.id} className="flex items-center py-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  className="w-4 h-4 text-blue-600 mr-3"
                />
                <span className="text-gray-700">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div className="p-4 border-b">
          <h3 className="font-semibold text-gray-700 mb-3">Rating</h3>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map(rating => (
              <label key={rating} className="flex items-center py-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded text-blue-600 mr-3"
                />
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-gray-600 text-sm">
                    & ke atas
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4">
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors mb-3">
            Terapkan Filter
          </button>
          <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            Reset Filter
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;