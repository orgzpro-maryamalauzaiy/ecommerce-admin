import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiSave, FiUpload, FiX, FiChevronLeft, FiCopy } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getProductById, updateProduct } from '../../services/productService';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import './ProductEdit.css';

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    discount: 0,
    category: '',
    stock: 0,
    sku: '',
    tags: [],
    featured: false,
    colors: [],
    bgColor: '#ffffff',
    panelColor: '#f8f9fa',
    images: []
  });

  const categories = [
    'Earrings',
    'Necklaces',
    'Bracelets',
    'Rings',
    'Hair Accessories',
    'Sets',
    'Other'
  ];

  const colorPresets = [
    { name: 'Cherry Red', value: '#ff6b8b' },
    { name: 'Blossom Pink', value: '#ffa8b6' },
    { name: 'Leaf Green', value: '#06d6a0' },
    { name: 'Sky Blue', value: '#118ab2' },
    { name: 'Gold', value: '#ffd166' },
    { name: 'Silver', value: '#f8f9fa' },
    { name: 'Black', value: '#073b4c' },
    { name: 'White', value: '#ffffff' }
  ];

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      // Mock data - in real app, fetch from API
      const mockProduct = {
        id: parseInt(id),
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
        bgColor: '#fff0f3',
        panelColor: '#ffffff',
        images: [
          'https://images.unsplash.com/photo-1594576722517-5d3dde75f2ca?w=400&h=400&fit=crop',
          'https://images.unsplash.com/photo-1519415711931-702deacf5be8?w=400&h=400&fit=crop'
        ],
        createdAt: '2024-01-15',
        updatedAt: '2024-01-20'
      };

      setFormData({
        ...mockProduct,
        price: mockProduct.price.toString(),
        originalPrice: mockProduct.originalPrice.toString()
      });
    } catch (error) {
      toast.error('Failed to load product');
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTagsChange = (tags) => {
    setFormData(prev => ({
      ...prev,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    }));
  };

  const handleColorsChange = (colors) => {
    setFormData(prev => ({
      ...prev,
      colors
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map(file => URL.createObjectURL(file));
    
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageUrls]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const setPrimaryImage = (index) => {
    const newImages = [...formData.images];
    const [primary] = newImages.splice(index, 1);
    setFormData(prev => ({
      ...prev,
      images: [primary, ...newImages]
    }));
  };

  const calculateDiscount = () => {
    const price = parseFloat(formData.price) || 0;
    const originalPrice = parseFloat(formData.originalPrice) || price;
    
    if (originalPrice > price && originalPrice > 0) {
      const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
      setFormData(prev => ({ ...prev, discount }));
    } else {
      setFormData(prev => ({ ...prev, discount: 0 }));
    }
  };

  const handleColorPresetSelect = (color) => {
    setFormData(prev => ({
      ...prev,
      colors: [...new Set([...prev.colors, color])]
    }));
  };

  const duplicateProduct = () => {
    const newProduct = {
      ...formData,
      name: `${formData.name} (Copy)`,
      sku: `${formData.sku}-COPY`,
      id: Date.now() // Generate new ID
    };
    
    // In real app, save to backend
    toast.info('Product duplicated - ready to save as new product');
    setFormData(newProduct);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      toast.error('Product name is required');
      return;
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast.error('Valid price is required');
      return;
    }

    if (!formData.category) {
      toast.error('Category is required');
      return;
    }

    setSaving(true);

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : parseFloat(formData.price),
        stock: parseInt(formData.stock),
        discount: parseInt(formData.discount)
      };

      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Product updated successfully!');
      navigate('/products');
    } catch (error) {
      toast.error('Failed to update product');
      console.error('Error updating product:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        // Mock delete
        await new Promise(resolve => setTimeout(resolve, 500));
        toast.success('Product deleted successfully');
        navigate('/products');
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <LoadingSpinner />
        <p>Loading product...</p>
      </div>
    );
  }

  return (
    <div className="product-edit-page">
      <div className="page-header">
        <button
          onClick={() => navigate('/products')}
          className="btn btn-outline"
          style={{ marginBottom: '1rem' }}
        >
          <FiChevronLeft /> Back to Products
        </button>
        
        <div className="header-content">
          <div>
            <h1>Edit Product</h1>
            <p>Update product details</p>
          </div>
          <div className="header-actions">
            <button
              onClick={duplicateProduct}
              className="btn btn-outline"
            >
              <FiCopy /> Duplicate
            </button>
            <button
              onClick={handleSubmit}
              disabled={saving}
              className="btn btn-primary"
            >
              <FiSave /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Basic Information */}
            <div className="form-section">
              <h2 className="section-title">Basic Information</h2>
              
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Product Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-control"
                  rows="6"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="category" className="form-label">
                    Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="sku" className="form-label">
                    SKU
                  </label>
                  <input
                    type="text"
                    id="sku"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="tags" className="form-label">
                  Tags
                </label>
                <input
                  type="text"
                  id="tags"
                  value={formData.tags.join(', ')}
                  onChange={(e) => handleTagsChange(e.target.value)}
                  className="form-control"
                  placeholder="Separate tags with commas"
                />
                <div className="tags-preview">
                  {formData.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                  />
                  <span>Featured Product</span>
                </label>
              </div>
            </div>

            {/* Pricing & Stock */}
            <div className="form-section">
              <h2 className="section-title">Pricing & Inventory</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="price" className="form-label">
                    Selling Price *
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      id="price"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      onBlur={calculateDiscount}
                      className="form-control"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="originalPrice" className="form-label">
                    Original Price
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      id="originalPrice"
                      name="originalPrice"
                      value={formData.originalPrice}
                      onChange={handleChange}
                      onBlur={calculateDiscount}
                      className="form-control"
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="discount" className="form-label">
                  Discount: {formData.discount}%
                </label>
                <input
                  type="range"
                  id="discount"
                  name="discount"
                  value={formData.discount}
                  onChange={handleChange}
                  className="form-range"
                  min="0"
                  max="90"
                  step="5"
                />
              </div>

              <div className="form-group">
                <label htmlFor="stock" className="form-label">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="form-control"
                  min="0"
                />
                <div className="stock-status">
                  {formData.stock === 0 ? (
                    <span className="status-badge status-out">Out of Stock</span>
                  ) : formData.stock < 10 ? (
                    <span className="status-badge status-low">Low Stock</span>
                  ) : (
                    <span className="status-badge status-in">In Stock</span>
                  )}
                </div>
              </div>
            </div>

            {/* Colors & Design */}
            <div className="form-section">
              <h2 className="section-title">Colors & Design</h2>
              
              <div className="form-group">
                <label className="form-label">Color Options</label>
                <div className="color-presets-grid">
                  {colorPresets.map(preset => (
                    <button
                      key={preset.value}
                      type="button"
                      className="color-preset-btn"
                      style={{ background: preset.value }}
                      onClick={() => handleColorPresetSelect(preset.value)}
                      title={preset.name}
                    />
                  ))}
                </div>
                <div className="selected-colors">
                  {formData.colors.map((color, index) => (
                    <div key={index} className="selected-color">
                      <div
                        className="color-circle"
                        style={{ background: color }}
                      />
                      <span>{color}</span>
                      <button
                        type="button"
                        onClick={() => handleColorsChange(
                          formData.colors.filter((_, i) => i !== index)
                        )}
                        className="remove-color"
                      >
                        <FiX />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="bgColor" className="form-label">
                    Background Color
                  </label>
                  <div className="color-input">
                    <input
                      type="color"
                      id="bgColor"
                      name