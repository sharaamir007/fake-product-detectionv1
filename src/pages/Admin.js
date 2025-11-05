import React, { useState, useMemo, useEffect } from 'react';
import { useToast } from '../utils/toast';
import { initialProducts } from '../data/products';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: ''
  });
  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({
    gtin: '',
    productName: '',
    brand: '',
    category: 'Food & Spices',
    isGenuine: true
  });
  const [editProduct, setEditProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const { addToast } = useToast();

  // Admin credentials (in real app, this would be from backend)
  const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123',
    securityCode: '2024' // Additional security layer
  };

  const categories = [
    'Food & Spices', 'Beverages', 'Health & Personal Care', 'Dairy',
    'Frozen Food', 'Confectionery', 'Bakery', 'Footwear', 'Apparel',
    'Home Textile', 'Gardening', 'Home & Kitchen', 'Electronics', 'Sports'
  ];

  // Check if user was already logged in
  useEffect(() => {
    const savedLogin = localStorage.getItem('adminLoggedIn');
    if (savedLogin === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (isLocked) {
      addToast('Account temporarily locked. Try again later.', 'error');
      return;
    }

    if (!loginForm.username || !loginForm.password) {
      addToast('Please enter both username and password', 'error');
      return;
    }

    if (loginForm.username === ADMIN_CREDENTIALS.username && 
        loginForm.password === ADMIN_CREDENTIALS.password) {
      setIsLoggedIn(true);
      setLoginAttempts(0);
      localStorage.setItem('adminLoggedIn', 'true');
      addToast('Welcome back, Admin!', 'success');
      setLoginForm({ username: '', password: '' });
    } else {
      const attempts = loginAttempts + 1;
      setLoginAttempts(attempts);
      
      if (attempts >= 3) {
        setIsLocked(true);
        addToast('Too many failed attempts. Account locked for 5 minutes.', 'error');
        
        // Auto unlock after 5 minutes
        setTimeout(() => {
          setIsLocked(false);
          setLoginAttempts(0);
          addToast('Account unlocked. You can try logging in again.', 'info');
        }, 300000); // 5 minutes
      } else {
        addToast(`Invalid credentials! ${3 - attempts} attempts remaining`, 'error');
      }
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('adminLoggedIn');
    addToast('You have been logged out successfully', 'info');
  };

  const filteredProducts = useMemo(() => {
    let results = products;

    if (searchTerm) {
      results = results.filter(product =>
        product.gtin.includes(searchTerm) ||
        product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filter !== 'all') {
      results = results.filter(product =>
        filter === 'genuine' ? product.isGenuine : !product.isGenuine
      );
    }

    return results;
  }, [products, searchTerm, filter]);

  const stats = useMemo(() => {
    const total = products.length;
    const genuine = products.filter(p => p.isGenuine).length;
    const fake = products.filter(p => !p.isGenuine).length;
    const authenticityRate = total > 0 ? ((genuine / total) * 100).toFixed(1) : '0';

    return { total, genuine, fake, authenticityRate };
  }, [products]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    
    if (!newProduct.gtin || !newProduct.productName || !newProduct.brand) {
      addToast('Please fill all required fields', 'error');
      return;
    }

    // Check for duplicate GTIN
    if (products.find(p => p.gtin === newProduct.gtin)) {
      addToast('Product with this GTIN already exists', 'error');
      return;
    }

    setProducts(prev => [...prev, { ...newProduct }]);
    addToast(`Product "${newProduct.productName}" added successfully`, 'success');
    
    setNewProduct({
      gtin: '',
      productName: '',
      brand: '',
      category: 'Food & Spices',
      isGenuine: true
    });
  };

  const handleEditProduct = (product) => {
    setEditProduct(product);
    setNewProduct(product);
  };

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    
    if (!newProduct.gtin || !newProduct.productName || !newProduct.brand) {
      addToast('Please fill all required fields', 'error');
      return;
    }

    setProducts(prev => prev.map(p => 
      p.gtin === editProduct.gtin ? { ...newProduct } : p
    ));
    
    addToast(`Product "${newProduct.productName}" updated successfully`, 'success');
    setEditProduct(null);
    setNewProduct({
      gtin: '',
      productName: '',
      brand: '',
      category: 'Food & Spices',
      isGenuine: true
    });
  };

  const handleDeleteProduct = (gtin, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      setProducts(prev => prev.filter(product => product.gtin !== gtin));
      addToast(`Product "${productName}" deleted successfully`, 'success');
    }
  };

  const cancelEdit = () => {
    setEditProduct(null);
    setNewProduct({
      gtin: '',
      productName: '',
      brand: '',
      category: 'Food & Spices',
      isGenuine: true
    });
  };

  // Login Form Component
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center py-8">
        <div className="max-w-md w-full">
          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">🔒</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Admin Login
              </h1>
              <p className="text-gray-600">
                Enter your credentials to access the admin panel
              </p>
            </div>

            {isLocked && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <div className="flex items-center">
                  <span className="text-red-500 text-xl mr-3">⏰</span>
                  <div>
                    <p className="text-red-700 font-semibold">Account Temporarily Locked</p>
                    <p className="text-red-600 text-sm">
                      Too many failed login attempts. Please try again in 5 minutes.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  👤 Username
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Enter admin username"
                  disabled={isLocked}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  🔑 Password
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Enter your password"
                  disabled={isLocked}
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2 ${
                    loginAttempts === 0 ? 'bg-green-500' : 
                    loginAttempts === 1 ? 'bg-yellow-500' : 
                    'bg-red-500'
                  }`}></div>
                  <span className="text-gray-600">
                    {3 - loginAttempts} attempts remaining
                  </span>
                </div>
                <span className="text-blue-600 hover:text-blue-800 cursor-pointer">
                  Forgot password?
                </span>
              </div>

              <button
                type="submit"
                disabled={isLocked}
                className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all ${
                  isLocked 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                }`}
              >
                {isLocked ? 'Account Locked' : '🚪 Login to Admin Panel'}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-2">Demo Credentials:</h3>
              <div className="text-sm text-blue-700 space-y-1">
                <p><strong>Username:</strong> admin</p>
                <p><strong>Password:</strong> admin123</p>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="text-center mt-6">
            <p className="text-gray-500 text-sm">
              🔒 This area is restricted to authorized personnel only
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Main Admin Panel (shown after login)
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header with Logout */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 space-y-4 lg:space-y-0">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              ⚙️ Admin Control Panel
            </h1>
            <p className="text-gray-600">
              Welcome back, Administrator! Manage your product database securely.
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-700 font-semibold text-sm">Admin Online</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-6 py-2 rounded-xl hover:bg-red-600 transition-colors font-semibold flex items-center space-x-2"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-blue-500">
            <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-gray-600 font-semibold">Total Products</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-green-500">
            <div className="text-3xl font-bold text-green-600">{stats.genuine}</div>
            <div className="text-gray-600 font-semibold">Genuine</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-red-500">
            <div className="text-3xl font-bold text-red-600">{stats.fake}</div>
            <div className="text-gray-600 font-semibold">Fake</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-purple-500">
            <div className="text-3xl font-bold text-purple-600">{stats.authenticityRate}%</div>
            <div className="text-gray-600 font-semibold">Authenticity Rate</div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Add/Edit Product Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editProduct ? '✏️ Edit Product' : '➕ Add New Product'}
            </h2>
            
            <form onSubmit={editProduct ? handleUpdateProduct : handleAddProduct} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    GTIN Number *
                  </label>
                  <input
                    type="text"
                    value={newProduct.gtin}
                    onChange={(e) => setNewProduct({...newProduct, gtin: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="00012345678905"
                    required
                    disabled={!!editProduct}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Product Status *
                  </label>
                  <select
                    value={newProduct.isGenuine}
                    onChange={(e) => setNewProduct({...newProduct, isGenuine: e.target.value === 'true'})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value={true}>✅ Genuine</option>
                    <option value={false}>❌ Fake</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={newProduct.productName}
                  onChange={(e) => setNewProduct({...newProduct, productName: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Shan Biryani Masala"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Brand *
                  </label>
                  <input
                    type="text"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Shan"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold"
                >
                  {editProduct ? 'Update Product' : 'Add Product'}
                </button>
                
                {editProduct && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="px-6 bg-gray-500 text-white py-3 rounded-xl hover:bg-gray-600 transition-colors font-semibold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Products Management */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
              <h2 className="text-2xl font-bold text-gray-800">
                📋 Manage Products ({filteredProducts.length})
              </h2>
              
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products..."
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All</option>
                  <option value="genuine">Genuine</option>
                  <option value="fake">Fake</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">GTIN</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Brand</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredProducts.map((product, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm font-mono text-blue-600">{product.gtin}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{product.productName}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{product.brand}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full font-semibold ${
                          product.isGenuine 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {product.isGenuine ? 'Genuine' : 'Fake'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.gtin, product.productName)}
                            className="text-red-600 hover:text-red-800 font-medium"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No products found matching your criteria
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Security Footer */}
        <div className="mt-8 text-center">
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 inline-block">
            <p className="text-yellow-700 text-sm flex items-center justify-center space-x-2">
              <span>🔒</span>
              <span>Secure Admin Session - Remember to logout when done</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;