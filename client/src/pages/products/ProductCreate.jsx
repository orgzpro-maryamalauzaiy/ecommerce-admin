import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiUpload, FiX, FiChevronLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
// import ProductForm from '../../components/Products/ProductForm';
// import { createProduct } from '../../services/productService';
import './ProductCreate.css';
import axios from 'axios';
import LOCAL from '../../../config/local';

const BASE_URL = LOCAL

const ProductCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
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
    colors: ['#ff6b8b'],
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

  const generateSKU = () => {
    const prefix = 'CH';
    const categoryCode = formData.category.substring(0, 3).toUpperCase() || 'PRO';
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const sku = `${prefix}-${categoryCode}-${randomNum}`;
    setFormData(prev => ({ ...prev, sku }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      toast.error('Nama produk wajib diisi');
      return;
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast.error('Harga wajib diisi');
      return;
    }

    if (!formData.category) {
      toast.error('Kategori wajib diisi');
      return;
    }

    setLoading(true);

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : parseFloat(formData.price),
        stock: parseInt(formData.stock),
        discount: parseInt(formData.discount)
      };

      // In real app, upload images to server
      console.log('Creating product:', productData);
      
      // Mock API call
      // await new Promise(resolve => setTimeout(resolve, 1000));

      await axios.post(`${BASE_URL}/products`, productData)
            .then(result => {
              console.log(result)
              if(result.status == 200){
                toast.success('Product created successfully!');
                navigate('/products');
              }else{
                toast.success('Failed to create product');
                // navigate('/products');
              }
            })
            .catch(error => {
              console.log(error)
              toast.success('Error creating product');
            })
      
    } catch (error) {
      toast.error('Failed to create product');
      console.error('Error creating product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleColorPresetSelect = (color) => {
    setFormData(prev => ({
      ...prev,
      colors: [...new Set([...prev.colors, color])]
    }));
  };

  return (
    <div className="product-create-page">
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
            <h1>Create New Product</h1>
            <p>Add a new product to your catalog</p>
          </div>
          <div className="header-actions">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn btn-primary"
            >
              <FiSave /> {loading ? 'Creating...' : 'Create Product'}
            </button>
          </div>
        </div>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Left Column - Basic Info */}
            <div className="form-section">
              <h2 className="section-title">Basic Information</h2>
              
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Product Name *
                  <span className="form-hint">Enter a descriptive name for your product</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g., Cherry Blossom Earrings"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="description" className="form-label">
                  Description
                  <span className="form-hint">Detailed description of features and benefits</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-control"
                  rows="6"
                  placeholder="Describe your product..."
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
                    <span className="form-hint">Unique product identifier</span>
                  </label>
                  <div className="input-group">
                    <input
                      type="text"
                      id="sku"
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="e.g., CH-EAR-001"
                    />
                    <button
                      type="button"
                      onClick={generateSKU}
                      className="btn btn-outline"
                    >
                      Generate
                    </button>
                  </div>
                </div>
              </div>

              {/* <div className="form-group">
                <label htmlFor="tags" className="form-label">
                  Tags
                  <span className="form-hint">Separate tags with commas</span>
                </label>
                <input
                  type="text"
                  id="tags"
                  value={formData.tags.join(', ')}
                  onChange={(e) => handleTagsChange(e.target.value)}
                  className="form-control"
                  placeholder="cherry, earrings, gold, spring"
                />
                <div className="tags-preview">
                  {formData.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              </div> */}
            </div>

            {/* Middle Column - Pricing & Stock */}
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
                      placeholder="0.00"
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
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="discount" className="form-label">
                  Discount
                  <span className="form-hint">
                    {formData.discount > 0 ? `${formData.discount}% off` : 'No discount applied'}
                  </span>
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
                <div className="range-value">{formData.discount}%</div>
              </div>

              <div className="form-group">
                <label htmlFor="stock" className="form-label">
                  Stok
                </label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="form-control"
                  min="0"
                  placeholder="0"
                />
                <div className="stock-status">
                  {formData.stock === 0 ? (
                    <span className="status-badge status-out">Habis</span>
                  ) : formData.stock < 10 ? (
                    <span className="status-badge status-low">Stok Minim</span>
                  ) : (
                    <span className="status-badge status-in">Tersedia</span>
                  )}
                </div>
              </div>

              {/* <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                  />
                  <span>Featured Product</span>
                  <span className="form-hint">Tampilkan produk di Halaman Beranda</span>
                </label>
              </div> */}
            </div>

            {/* Right Column - Colors & Images */}
            <div className="form-section">
              <h2 className="section-title">Warna dan Gambar</h2>
              
              <div className="form-group">
                <label className="form-label">Pilihan Warna</label>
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
                <input
                  type="text"
                  placeholder="#RRGGBB"
                  className="form-control mt-2"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const value = e.target.value;
                      if (/^#[0-9A-F]{6}$/i.test(value)) {
                        handleColorPresetSelect(value);
                        e.target.value = '';
                      }
                    }
                  }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="bgColor" className="form-label">
                  Background Color
                </label>
                <div className="color-input">
                  <input
                    type="color"
                    id="bgColor"
                    name="bgColor"
                    value={formData.bgColor}
                    onChange={handleChange}
                    className="color-picker"
                  />
                  <input
                    type="text"
                    value={formData.bgColor}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      bgColor: e.target.value
                    }))}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="panelColor" className="form-label">
                  Panel Color
                </label>
                <div className="color-input">
                  <input
                    type="color"
                    id="panelColor"
                    name="panelColor"
                    value={formData.panelColor}
                    onChange={handleChange}
                    className="color-picker"
                  />
                  <input
                    type="text"
                    value={formData.panelColor}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      panelColor: e.target.value
                    }))}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Gambar</label>
                <div className="image-upload-area">
                  <input
                    type="file"
                    id="imageUpload"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="image-input"
                  />
                  <label htmlFor="imageUpload" className="upload-label">
                    <FiUpload />
                    <span>Klik untuk mengupload atau seret and lepaskan</span>
                    <small>PNG, JPG, GIF maks 5MB</small>
                  </label>
                </div>

                {formData.images.length > 0 && (
                  <div className="image-preview-grid">
                    {formData.images.map((image, index) => (
                      <div key={index} className="image-preview-item">
                        <img src={image} alt={`Preview ${index + 1}`} />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="remove-image-btn"
                        >
                          <FiX />
                        </button>
                        {index === 0 && (
                          <span className="primary-badge">Utama</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {formData.images.length === 0 && (
                  <div className="upload-hint">
                    <p>Upload setidaknya satu gambar. Gambar pertama akan ditampilkan sebagai gambar utama.</p>
                    {/* Upload at least one product image. The first image will be used as the primary display image. */}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="preview-section">
            <h2 className="section-title">Pratayang</h2>
            <div className="preview-card">
              <div
                className="preview-header"
                style={{ background: formData.bgColor }}
              >
                {formData.images[0] && (
                  <img src={formData.images[0]} alt="Preview" />
                )}
              </div>
              <div
                className="preview-body"
                style={{ background: formData.panelColor }}
              >
                <h3>{formData.name || 'Product Name'}</h3>
                <p>{formData.description || 'Product description will appear here'}</p>
                <div className="preview-price">
                  <span className="current-price">
                    ${(parseFloat(formData.price) || 0).toFixed(2)}
                  </span>
                  {formData.discount > 0 && (
                    <span className="original-price">
                      ${(parseFloat(formData.originalPrice) || parseFloat(formData.price) || 0).toFixed(2)}
                    </span>
                  )}
                </div>
                <div className="preview-colors">
                  {formData.colors.map((color, index) => (
                    <div
                      key={index}
                      className="preview-color-dot"
                      style={{ background: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="btn btn-outline"
            >
              Keluar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              <FiSave /> {loading ? 'Menambahkan produk...' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductCreate;