import React, { useState, useMemo } from 'react';
import { useToast } from '../utils/toast';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import BarcodeScanner from '../components/BarcodeScanner';
import { initialProducts } from '../data/products';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [scanGTIN, setScanGTIN] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const { addToast } = useToast();

  const filteredProducts = useMemo(() => {
    let results = initialProducts;

    // Apply search filter
    if (searchTerm) {
      results = results.filter(product => 
        product.gtin.includes(searchTerm) || 
        product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filter !== 'all') {
      results = results.filter(product => 
        filter === 'genuine' ? product.isGenuine : !product.isGenuine
      );
    }

    return results;
  }, [searchTerm, filter]);

  const stats = useMemo(() => {
    const total = initialProducts.length;
    const genuine = initialProducts.filter(p => p.isGenuine).length;
    const fake = initialProducts.filter(p => !p.isGenuine).length;
    const authenticityRate = ((genuine / total) * 100).toFixed(1);
    
    return { total, genuine, fake, authenticityRate };
  }, []);

  const handleScanResult = (scannedCode) => {
    // Clean the scanned code (remove any non-numeric characters for GTIN)
    const cleanCode = scannedCode.replace(/\D/g, '');
    
    if (cleanCode.length >= 12) {
      setSearchTerm(cleanCode);
      addToast(`📷 Scanned GTIN: ${cleanCode}`, 'success');
      
      // Auto-search for the scanned code
      const product = initialProducts.find(p => p.gtin.includes(cleanCode));
      if (product) {
        addToast(
          product.isGenuine 
            ? `✅ "${product.productName}" is GENUINE` 
            : `❌ "${product.productName}" is FAKE`,
          product.isGenuine ? 'success' : 'error'
        );
      } else {
        addToast('⚠️ Scanned product not found in database', 'info');
      }
    } else {
      addToast('Invalid barcode format scanned', 'error');
    }
    
    setShowScanner(false);
  };

  const handleQuickVerify = () => {
    if (scanGTIN.trim()) {
      const product = initialProducts.find(p => p.gtin === scanGTIN);
      if (product) {
        setSearchTerm(scanGTIN);
        addToast(
          product.isGenuine 
            ? `✅ "${product.productName}" is GENUINE` 
            : `❌ "${product.productName}" is FAKE`,
          product.isGenuine ? 'success' : 'error'
        );
      } else {
        addToast('⚠️ Product not found in database', 'error');
      }
      setScanGTIN('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Scanner Modal */}
      {showScanner && (
        <BarcodeScanner 
          onScan={handleScanResult}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">
              🛡️ Fake Product Detector
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Scan barcodes or enter GTIN numbers to verify product authenticity instantly
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{stats.total}+</div>
                <div className="text-blue-100">Products</div>
              </div>
              <div className="bg-green-500/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{stats.genuine}</div>
                <div className="text-green-100">Genuine</div>
              </div>
              <div className="bg-red-500/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{stats.fake}</div>
                <div className="text-red-100">Fake</div>
              </div>
              <div className="bg-purple-500/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{stats.authenticityRate}%</div>
                <div className="text-purple-100">Authentic Rate</div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowScanner(true)}
                className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors font-semibold text-lg flex items-center justify-center space-x-2"
              >
                <span>📷</span>
                <span>Scan Barcode</span>
              </button>
              <button
                onClick={() => document.getElementById('quick-search')?.focus()}
                className="bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-600 transition-colors font-semibold text-lg flex items-center justify-center space-x-2"
              >
                <span>🔍</span>
                <span>Enter GTIN Manually</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 -mt-8 relative">
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filter={filter}
          setFilter={setFilter}
          scanGTIN={scanGTIN}
          setScanGTIN={setScanGTIN}
          onScanClick={() => setShowScanner(true)}
        />

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              📦 Product Verification Results
            </h2>
            <p className="text-gray-600">
              Found {filteredProducts.length} product(s) matching your criteria
            </p>
          </div>
          
          {searchTerm && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Searching for:</span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {searchTerm}
              </span>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilter('all');
                  addToast('Search cleared', 'info');
                }}
                className="px-3 py-1 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={`${product.gtin}-${index}`} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Products Found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              {searchTerm 
                ? `No products found for "${searchTerm}". Try scanning a barcode or checking the GTIN number.`
                : 'Try scanning a barcode or searching for a product.'
              }
            </p>
            <button
              onClick={() => setShowScanner(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold"
            >
              📷 Scan Barcode Now
            </button>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">📷</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Barcode Scanning</h3>
            <p className="text-gray-600">
              Use your camera to scan barcodes instantly. Supports GTIN-13, EAN-13, and UPC formats.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Quick Verification</h3>
            <p className="text-gray-600">
              Enter GTIN numbers manually for instant product authenticity verification.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Advanced Search</h3>
            <p className="text-gray-600">
              Search by product name, brand, or category with smart filtering options.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;