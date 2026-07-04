import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiEdit, 
  FiTrash2, 
  FiEye, 
  FiPlus, 
  FiFilter,
  FiSearch,
  FiGrid,
  FiList
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import ProductCard from '../../components/products/productCard';
// import ProductTable from '../../components/Products/ProductTable';
// import LoadingSpinner from '../../components/Common/LoadingSpinner';
// import { deleteProduct } from '../../services/productService';
import './ProductList.css';
import axios from 'axios'
import LOCAL from '../../../config/local.js';

const BASE_URL = LOCAL

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Sample categories
  const categories = [
    'all',
    'Earrings',
    'Necklaces',
    'Bracelets',
    'Rings',
    'Hair Accessories',
    'Sets'
  ];

  useEffect(() => {
    fetchProducts();
    console.log('products',products)
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchTerm, selectedCategory, sortBy]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // For demo, using mock data. In real app, use API call
      const mockProducts = [
        {
          id: 1,
          name: 'Cherry Blossom Earrings',
          description: 'Delicate cherry blossom earrings with crystals',
          price: 29.99,
          originalPrice: 39.99,
          discount: 25,
          image: 'https://images.unsplash.com/photo-1594576722517-5d3dde75f2ca?w=400&h=400&fit=crop',
          category: 'Earrings',
          stock: 45,
          sku: 'CH-E001',
          tags: ['cherry', 'blossom', 'crystal', 'spring'],
          featured: true,
          colors: ['#ff6b8b', '#ffa8b6', '#ffffff'],
          createdAt: '2024-01-15',
          updatedAt: '2024-01-20'
        },
        {
          id: 2,
          name: 'Cherry Pendant Necklace',
          description: 'Elegant cherry pendant necklace with 18k gold plating',
          price: 49.99,
          originalPrice: 59.99,
          discount: 17,
          image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
          category: 'Necklaces',
          stock: 28,
          sku: 'CH-N001',
          tags: ['cherry', 'pendant', 'gold', 'elegant'],
          featured: true,
          colors: ['#ff6b8b', '#ffd166', '#ffffff'],
          createdAt: '2024-01-10',
          updatedAt: '2024-01-18'
        },
        {
          id: 3,
          name: 'Cherry Charm Bracelet',
          description: 'Adjustable bracelet with cherry charms',
          price: 34.99,
          originalPrice: 34.99,
          discount: 0,
          image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
          category: 'Bracelets',
          stock: 62,
          sku: 'CH-B001',
          tags: ['cherry', 'charm', 'bracelet', 'adjustable'],
          featured: false,
          colors: ['#ff6b8b', '#ffa8b6', '#06d6a0'],
          createdAt: '2024-01-05',
          updatedAt: '2024-01-12'
        },
        {
          id: 4,
          name: 'Cherry Hair Clip Set',
          description: 'Set of 3 cherry-shaped hair accessories',
          price: 24.99,
          originalPrice: 29.99,
          discount: 17,
          image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
          category: 'Hair Accessories',
          stock: 85,
          sku: 'CH-H001',
          tags: ['cherry', 'hair', 'clip', 'set'],
          featured: true,
          colors: ['#ff6b8b', '#118ab2', '#ffffff'],
          createdAt: '2024-01-08',
          updatedAt: '2024-01-08'
        },
        {
          id: 5,
          name: 'Cherry Stud Earrings',
          description: 'Simple cherry stud earrings for everyday wear',
          price: 19.99,
          originalPrice: 24.99,
          discount: 20,
          image: 'https://images.unsplash.com/photo-1519415711931-702deacf5be8?w=400&h=400&fit=crop',
          category: 'Earrings',
          stock: 0,
          sku: 'CH-E002',
          tags: ['cherry', 'stud', 'simple', 'everyday'],
          featured: false,
          colors: ['#ff6b8b', '#073b4c'],
          createdAt: '2024-01-03',
          updatedAt: '2024-01-10'
        },
        {
          id: 6,
          name: 'Cherry Ring Set',
          description: 'Set of 3 adjustable cherry rings',
          price: 39.99,
          originalPrice: 49.99,
          discount: 20,
          image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop',
          category: 'Rings',
          stock: 37,
          sku: 'CH-R001',
          tags: ['cherry', 'ring', 'set', 'adjustable'],
          featured: true,
          colors: ['#ff6b8b', '#ffa8b6', '#06d6a0'],
          createdAt: '2024-01-12',
          updatedAt: '2024-01-19'
        }
      ];
      await axios.get(`${BASE_URL}/products`)
                  .then(result => {
                    console.log(result)
                    if(result.status == 200){
                      setProducts(result.data.data);
                      setFilteredProducts(result.data.data);
                    }
                  })
                  .catch(error => {
                    console.log(error)
                    // toast.error('Failed to get products');
                  })
      
    } catch (error) {
      toast.error('Failed to load products');
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortProducts = () => {
    let result = [...products];

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.sku.toLowerCase().includes(term) ||
        product.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Sort products
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'stock-low':
        result.sort((a, b) => a.stock - b.stock);
        break;
      case 'stock-high':
        result.sort((a, b) => b.stock - a.stock);
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      // await deleteProduct(productToDelete.id);
      setProducts(products.filter(p => p.id !== productToDelete.id));
      toast.success('Product deleted successfully');
    } catch (error) {
      toast.error('Failed to delete product', error);
    } finally {
      setShowDeleteModal(false);
      setProductToDelete(null);
    }
  };

  const handleSelectProduct = (productId) => {
    setSelectedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const handleBulkDelete = () => {
    if (selectedProducts.length === 0) {
      toast.warning('Please select products to delete');
      return;
    }

    if (window.confirm(`Delete ${selectedProducts.length} selected products?`)) {
      setProducts(products.filter(p => !selectedProducts.includes(p.id)));
      setSelectedProducts([]);
      toast.success('Selected products deleted');
    }
  };

  const handleBulkUpdate = (field, value) => {
    if (selectedProducts.length === 0) {
      toast.warning('Please select products to update');
      return;
    }

    setProducts(products.map(product =>
      selectedProducts.includes(product.id)
        ? { ...product, [field]: value }
        : product
    ));
    toast.success(`Updated ${field} for ${selectedProducts.length} products`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        {/* <LoadingSpinner /> */}
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="product-list-page">
      {/* Header */}
      <div className="page-header">
        <div className="header-content">
          <div>
            <h1>Products</h1>
            <p>Manage your product catalog ({filteredProducts.length} items)</p>
          </div>
          <div className="header-actions">
            <Link to="/products/new" className="btn btn-primary">
              <FiPlus /> Add Product
            </Link>
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="controls-card">
        <div className="controls-grid">
          {/* Search */}
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <label className="filter-label">
              <FiFilter /> Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label className="filter-label">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A-Z</option>
              <option value="name-desc">Name: Z-A</option>
              <option value="stock-low">Stock: Low to High</option>
              <option value="stock-high">Stock: High to Low</option>
            </select>
          </div>

          {/* View Toggle */}
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <FiGrid />
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              <FiList />
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedProducts.length > 0 && (
          <div className="bulk-actions">
            <div className="bulk-info">
              <span>{selectedProducts.length} products selected</span>
            </div>
            <div className="bulk-buttons">
              <button
                onClick={() => handleBulkUpdate('featured', true)}
                className="btn btn-sm btn-outline"
              >
                Mark as Featured
              </button>
              <button
                onClick={() => handleBulkUpdate('featured', false)}
                className="btn btn-sm btn-outline"
              >
                Remove Featured
              </button>
              <button
                onClick={handleBulkDelete}
                className="btn btn-sm btn-danger"
              >
                <FiTrash2 /> Delete Selected
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Products Display */}
      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <FiSearch size={48} />
          </div>
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}
            className="btn btn-primary"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {viewMode === 'grid' ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onDelete={handleDeleteClick}
                  selected={selectedProducts.includes(product.id)}
                  onSelect={() => handleSelectProduct(product.id)}
                />
              ))}
            </div>
          ) : (
            <ProductTable
              products={filteredProducts}
              onDelete={handleDeleteClick}
              selectedProducts={selectedProducts}
              onSelectProduct={handleSelectProduct}
              onSelectAll={handleSelectAll}
            />
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && productToDelete && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Delete Product</h3>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to delete "<strong>{productToDelete.name}</strong>"?
              </p>
              <p className="text-muted">This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="btn btn-danger"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Summary */}
      <div className="stats-summary">
        <div className="stat-item">
          <div className="stat-value">{products.length}</div>
          <div className="stat-label">Total Products</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            ${products.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
          </div>
          <div className="stat-label">Total Value</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            {products.filter(p => p.discount > 0).length}
          </div>
          <div className="stat-label">On Sale</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            {products.filter(p => p.stock === 0).length}
          </div>
          <div className="stat-label">Out of Stock</div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;