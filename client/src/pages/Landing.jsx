import React, { useState, useEffect } from 'react';
import { 
  ChevronLeftIcon, 
  ChevronRightIcon,
  ShoppingCartIcon,
  UserIcon,
  SearchIcon,
  MenuIcon,
  XIcon,
  StarIcon,
  HeartIcon,
  EyeIcon,
  PhoneIcon,
  MailIcon,
  MapIcon,
  ShoppingBagIcon,
  TagIcon,
  FireIcon,
  TrendingUpIcon,
  ShieldCheckIcon,
  TruckIcon,
  ArrowRightIcon,
  HomeIcon,
  CollectionIcon,
  SparklesIcon,
  ChartBarIcon
} from '@heroicons/react/outline';
import '../styles/landing.css'

const Landing = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wishlist, setWishlist] = useState([]);

  // Data arrays (same as before, but we'll use them with compact classes)
  const banners = [
    {
      id: 1,
      title: "Diskon Spesial",
      subtitle: "Hingga 70% Off",
      description: "Produk terbaik dengan harga spesial",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      cta: "Beli Sekarang",
      ctaLink: "/products/sale"
    },
    // ... other banners
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Smart Watch Pro",
      category: "Elektronik",
      price: 2499000,
      originalPrice: 2999000,
      rating: 4.8,
      reviewCount: 124,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      discount: 17,
      tags: ["Bestseller"]
    },
    // ... other products
  ];

  const categories = [
    {
      id: 1,
      name: "Elektronik",
      icon: "📱",
      productCount: 245,
      link: "/category/electronics"
    },
    // ... other categories
  ];

  const trends = [
    {
      id: 1,
      title: "Smart Home",
      description: "Perangkat pintar untuk rumah",
      productsCount: 45,
      trendScore: "🔥 Hot"
    },
    // ... other trends
  ];

  const allProducts = [
    // ... products array
  ];

  const navItems = [
    { name: "Beranda", link: "/" },
    { name: "Produk", link: "/products" },
    { name: "Kategori", link: "/categories" },
    { name: "Promo", link: "/promo" },
    { name: "Trend", link: "/trends" },
    { name: "Tentang", link: "/about" },
    { name: "Kontak", link: "/contact" }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-sm">
      {/* Navigation - Compact */}
      <nav className="compact-nav">
        <div className="compact-container h-full">
          <div className="flex-between h-full">
            {/* Left: Logo & Menu */}
            <div className="flex-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="compact-icon-btn md:hidden mr-2"
              >
                <MenuIcon className="w-4 h-4" />
              </button>
              
              <a href="/" className="flex-center space-x-2">
                <div className="logo">RQA</div>
                <div>
                  <div className="logo-text">RQ Academy</div>
                  <div className="logo-subtext">Premium Store</div>
                </div>
              </a>

              {/* Desktop Navigation */}
              <div className="hidden md:flex ml-6 space-x-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.link}
                    className="compact-nav-item"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex-center space-x-2">
              <div className="hidden md:flex-center compact-search">
                <SearchIcon className="w-3 h-3 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Cari produk..."
                  className="bg-transparent w-full outline-none text-sm"
                />
              </div>

              <button className="compact-icon-btn md:hidden">
                <SearchIcon className="w-4 h-4" />
              </button>

              <a href="/wishlist" className="relative compact-icon-btn">
                <HeartIcon className={`w-4 h-4 ${
                  wishlist.length > 0 ? 'text-red-500 fill-current' : 'text-gray-700'
                }`} />
                {wishlist.length > 0 && (
                  <span className="compact-badge absolute bg-red-500 text-white rounded-full flex-center">
                    {wishlist.length}
                  </span>
                )}
              </a>

              <a href="/cart" className="relative compact-icon-btn">
                <ShoppingCartIcon className="w-4 h-4" />
                <span className="compact-badge absolute bg-blue-600 text-white rounded-full flex-center">
                  3
                </span>
              </a>

              <button className="compact-icon-btn">
                <div className="w-6 h-6 bg-gray-200 rounded-full flex-center">
                  <UserIcon className="w-3 h-3 text-gray-600" />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="py-3">
                <div className="mb-3">
                  <div className="flex-center bg-gray-100 rounded p-2">
                    <SearchIcon className="w-3 h-3 text-gray-500 mr-2" />
                    <input
                      type="text"
                      placeholder="Cari produk..."
                      className="bg-transparent w-full outline-none text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.link}
                      className="compact-nav-item text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Banner Slider - Compact */}
      <section className="compact-banner">
        <div className="compact-container h-full">
          <div className="flex h-full transition-transform duration-500"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {banners.map((banner) => (
              <div key={banner.id} className="compact-banner-slide flex-shrink-0">
                <div className="flex flex-col md:flex-row items-center h-full">
                  <div className="md:w-1/2 text-white mb-6 md:mb-0 md:pr-6">
                    <div className="compact-banner-subtitle">{banner.subtitle}</div>
                    <h1 className="compact-banner-title font-semibold">{banner.title}</h1>
                    <p className="compact-banner-text">{banner.description}</p>
                    <a
                      href={banner.ctaLink}
                      className="compact-banner-btn inline-flex items-center font-medium"
                    >
                      {banner.cta}
                      <ArrowRightIcon className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                  <div className="md:w-1/2">
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="compact-banner-image"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="compact-banner-nav absolute left-2 top-1/2 -translate-y-1/2 flex-center rounded-full"
          >
            <ChevronLeftIcon className="w-4 h-4 text-white" />
          </button>
          
          <button
            onClick={nextSlide}
            className="compact-banner-nav absolute right-2 top-1/2 -translate-y-1/2 flex-center rounded-full"
          >
            <ChevronRightIcon className="w-4 h-4 text-white" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex-center space-x-1">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`compact-banner-dot rounded-full transition-all ${
                  currentSlide === index ? 'active' : ''
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products - Compact */}
      <section className="compact-section">
        <div className="compact-container">
          <div className="section-header flex-between">
            <div>
              <h2 className="section-title">Produk Unggulan</h2>
              <p className="section-subtitle">Produk terbaik dengan kualitas premium</p>
            </div>
            <a href="/products/featured" className="section-link flex-center">
              Lihat Semua <ArrowRightIcon className="w-3 h-3 ml-1" />
            </a>
          </div>

          <div className="compact-product-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="compact-product-card">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="compact-product-image"
                  />
                  {product.discount > 0 && (
                    <div className="compact-product-badge absolute">
                      -{product.discount}%
                    </div>
                  )}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="compact-product-wishlist absolute flex-center"
                  >
                    <HeartIcon className={`w-3 h-3 ${
                      wishlist.includes(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'
                    }`} />
                  </button>
                </div>
                <div className="compact-product-content">
                  <div className="compact-product-category">{product.category}</div>
                  <h3 className="compact-product-name">{product.name}</h3>
                  <div className="compact-product-rating flex-center">
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`star ${i < Math.floor(product.rating) ? '' : 'star-empty'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-600 ml-1">
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>
                  <div className="flex-between">
                    <div>
                      <span className="compact-product-price">
                        Rp {product.price.toLocaleString('id-ID')}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="compact-product-old-price">
                          Rp {product.originalPrice.toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>
                    <a
                      href={`/product/${product.id}`}
                      className="compact-product-btn"
                    >
                      Beli
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories - Compact */}
      <section className="compact-section compact-section-alt">
        <div className="compact-container">
          <div className="section-header text-center mb-6">
            <h2 className="section-title">Kategori Produk</h2>
            <p className="section-subtitle">Temukan produk favorit Anda</p>
          </div>

          <div className="compact-category-grid">
            {categories.map((category) => (
              <a
                key={category.id}
                href={category.link}
                className="compact-category-card"
              >
                <div className="compact-category-icon">{category.icon}</div>
                <div className="compact-category-name">{category.name}</div>
                <div className="compact-category-count">{category.productCount} Produk</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trends - Compact */}
      <section className="compact-section">
        <div className="compact-container">
          <div className="section-header flex-between">
            <div>
              <h2 className="section-title">Trend & Rekomendasi</h2>
              <p className="section-subtitle">Produk yang sedang populer</p>
            </div>
            <a href="/trends" className="section-link flex-center">
              Lihat Semua <ArrowRightIcon className="w-3 h-3 ml-1" />
            </a>
          </div>

          <div className="compact-trend-grid">
            {trends.map((trend) => (
              <div key={trend.id} className="compact-trend-card">
                <div className="compact-trend-badge">{trend.trendScore}</div>
                <h3 className="compact-trend-title">{trend.title}</h3>
                <p className="compact-trend-desc">{trend.description}</p>
                <div className="compact-trend-footer flex-between">
                  <span>{trend.productsCount} Produk</span>
                  <a href={`/trend/${trend.id}`} className="flex-center text-blue-600">
                    Jelajahi <ArrowRightIcon className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="mt-6 compact-benefit-grid">
            {[
              { icon: TruckIcon, title: "Gratis Ongkir", desc: "Min. Rp 500.000" },
              { icon: ShieldCheckIcon, title: "Garansi 1 Tahun", desc: "Garansi resmi" },
              { icon: ShoppingBagIcon, title: "Original", desc: "100% produk original" },
              { icon: TrendingUpIcon, title: "Harga Terbaik", desc: "Harga kompetitif" }
            ].map((benefit, index) => (
              <div key={index} className="compact-benefit-card">
                <benefit.icon className="compact-benefit-icon" />
                <div className="compact-benefit-title">{benefit.title}</div>
                <div className="compact-benefit-desc">{benefit.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Products - Compact */}
      <section className="compact-section compact-section-alt">
        <div className="compact-container">
          <div className="section-header flex-between">
            <div>
              <h2 className="section-title">Semua Produk</h2>
              <p className="section-subtitle">Temukan berbagai produk berkualitas</p>
            </div>
            <select className="compact-select">
              <option>Urutkan: Populer</option>
              <option>Harga Terendah</option>
              <option>Harga Tertinggi</option>
              <option>Rating Tertinggi</option>
            </select>
          </div>

          <div className="compact-product-list-grid">
            {allProducts.map((product) => (
              <div key={product.id} className="compact-product-list-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="compact-product-list-image"
                />
                <div className="compact-product-list-content">
                  <div className="compact-product-list-name">{product.name}</div>
                  <div className="flex-between">
                    <div className="compact-product-list-price">
                      Rp {product.price.toLocaleString('id-ID')}
                    </div>
                    <a href={`/product/${product.id}`}>
                      <EyeIcon className="w-4 h-4 text-gray-500" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <a href="/products" className="compact-btn compact-btn-primary inline-flex items-center">
              Lihat Semua Produk <ArrowRightIcon className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer - Compact */}
      <footer className="compact-footer">
        <div className="compact-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Brand */}
            <div>
              <div className="compact-footer-logo flex-center">RQA</div>
              <p className="text-sm text-gray-400 mb-4">
                Menyediakan produk berkualitas dengan pelayanan terbaik.
              </p>
              <div className="flex space-x-2">
                {['FB', 'IG', 'TW', 'YT'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-6 h-6 bg-gray-800 rounded flex-center text-xs text-gray-400 hover:text-white"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="compact-footer-title">Link Cepat</h3>
              <div className="compact-footer-links grid grid-cols-2 gap-1">
                {navItems.map((item) => (
                  <a key={item.name} href={item.link}>{item.name}</a>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="compact-footer-title">Kategori</h3>
              <div className="compact-footer-links space-y-1">
                {categories.map((category) => (
                  <a key={category.id} href={category.link}>{category.name}</a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="compact-footer-title">Kontak & Alamat</h3>
              <div className="compact-footer-contact space-y-2">
                <div className="flex items-start">
                  <MapIcon className="w-3 h-3 mt-0.5 mr-2 flex-shrink-0" />
                  <span>Jl. Pendidikan No. 123, Jakarta Selatan</span>
                </div>
                <div className="flex items-center">
                  <PhoneIcon className="w-3 h-3 mr-2 flex-shrink-0" />
                  <a href="tel:+622112345678">+62 21 1234 5678</a>
                </div>
                <div className="flex items-center">
                  <MailIcon className="w-3 h-3 mr-2 flex-shrink-0" />
                  <a href="mailto:info@rqastore.com">info@rqastore.com</a>
                </div>
              </div>

              <div className="mt-4 compact-footer-newsletter">
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Email Anda"
                    className="flex-1 rounded-l px-3 outline-none"
                  />
                  <button className="px-3 rounded-r font-medium">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="compact-footer-bottom flex-between">
            <div>© {new Date().getFullYear()} RQ Academy Store</div>
            <div className="flex space-x-4">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/faq">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;