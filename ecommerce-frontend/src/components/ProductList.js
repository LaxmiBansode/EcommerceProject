import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import ProductForm from './ProductForm'; // Add this import

const ProductList = ({ user, onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await productAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      alert('Error loading products');
    }
  };

  const handleSearch = async () => {
    try {
      const response = await productAPI.search(searchTerm);
      setProducts(response.data);
    } catch (error) {
      alert('Error searching products');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        loadProducts();
      } catch (error) {
        alert('Error deleting product');
      }
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const filteredProducts = products.filter(product => 
    product.stockQuantity > 0
  );

  return (
    <div className="product-list">
      <div className="header">
        <h2>Products</h2>
        
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
          <button onClick={loadProducts}>Clear</button>
        </div>

        {user?.role === 'ADMIN' && (
          <button 
            className="btn-primary"
            onClick={() => { setEditingProduct(null); setShowForm(true); }}
          >
            Add Product
          </button>
        )}
      </div>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={() => {
            setShowForm(false);
            setEditingProduct(null);
            loadProducts();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            {product.imageUrl && (
              <img src={product.imageUrl} alt={product.name} className="product-image" />
            )}
            <h3>{product.name}</h3>
            <p className="description">{product.description}</p>
            <p className="price">${product.price?.toFixed(2)}</p>
            <p className="stock">Stock: {product.stockQuantity}</p>
            
            <div className="product-actions">
              <button 
                className="btn-secondary"
                onClick={() => onAddToCart(product)}
                disabled={product.stockQuantity === 0}
              >
                {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              
              {user?.role === 'ADMIN' && (
                <div className="admin-actions">
                  <button onClick={() => handleEdit(product)}>Edit</button>
                  <button onClick={() => handleDelete(product.id)}>Delete</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;