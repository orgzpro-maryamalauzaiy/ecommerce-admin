// components/Header.jsx
import React, { useState } from 'react';
import { 
  SearchIcon, 
  ShoppingCartIcon, 
  UserIcon,
  MenuIcon,
  XIcon
} from '@heroicons/react/outline';

const Header = ({ toggleSidebar }) => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Logo and Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Mobile Menu Button */}
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 lg:hidden"
            >
              <MenuIcon className="w-6 h-6" />
            </button>

            {/* Logo */}
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">RQA</span>
              </div>
              <span className="ml-2 text-xl font-bold text-gray-800 hidden md:block">
                RQ Academy
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex ml-8 space-x-6">
              <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                Beranda
              </a>
              <a href="/products" className="text-blue-600 font-medium">
                Produk
              </a>
              <a href="/courses" className="text-gray-700 hover:text-blue-600 font-medium">
                Kelas
              </a>
              <a href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
                Tentang Kami
              </a>
              <a href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
                Kontak
              </a>
            </nav>
          </div>

          {/* Right: Search, Cart, and User */}
          <div className="flex items-center space-x-4">
            
            {/* Search Bar */}
            <div className="relative">
              {searchOpen ? (
                <div className="absolute right-0 top-12 bg-white shadow-lg rounded-lg p-2 w-64">
                  <div className="flex items-center">
                    <input
                      type="text"
                      placeholder="Cari produk..."
                      className="flex-grow px-3 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700">
                      <SearchIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : null}
              
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full text-gray-600 hover:bg-gray-100"
              >
                <SearchIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Shopping Cart */}
            <button className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100">
              <ShoppingCartIcon className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>

            {/* User Profile */}
            <div className="relative group">
              <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-gray-700 font-medium hidden md:block">
                  John Doe
                </span>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border hidden group-hover:block">
                <div className="py-2">
                  <a href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Profil Saya
                  </a>
                  <a href="/orders" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Pesanan Saya
                  </a>
                  <a href="/settings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Pengaturan
                  </a>
                  <hr className="my-1" />
                  <button className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
                    Keluar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;