import React from 'react';

const SearchBar = ({ 
  searchTerm, 
  setSearchTerm, 
  filter, 
  setFilter, 
  scanGTIN, 
  setScanGTIN,
  onScanClick 
}) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-white/20">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Scan Button */}
        <div className="lg:col-span-1">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            📷 Scan Barcode
          </label>
          <button
            onClick={onScanClick}
            className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all font-semibold flex items-center justify-center space-x-2"
          >
            <span>📱</span>
            <span>Open Scanner</span>
          </button>
        </div>

        {/* Quick GTIN Input */}
<div className="lg:col-span-1">
  <label className="block text-sm font-bold text-gray-700 mb-2">
    🔍 Quick GTIN Verify
  </label>
  <div className="flex flex-col lg:flex-row lg:space-x-2 space-y-2 lg:space-y-0">
    <input
      type="text"
      value={scanGTIN}
      onChange={(e) => setScanGTIN(e.target.value)}
      placeholder="Enter GTIN..."
      className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
    /> 
    <button
      onClick={() => {
        if (scanGTIN) {
          setSearchTerm(scanGTIN);
          setScanGTIN('');
        }
      }}
      className="w-full lg:w-auto px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold whitespace-nowrap"
    >
      Verify
    </button>
  </div>
</div>
        {/* Advanced Search */}
        <div className="lg:col-span-1">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            🔎 Advanced Search
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter products names..."
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Filter */}
        <div className="lg:col-span-1">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            📊 Filter Status
          </label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
          >
            <option value="all">All Products</option>
            <option value="genuine">✅ Genuine Only</option>
            <option value="fake">❌ Fake Only</option>
          </select>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setSearchTerm('')}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
        >
          Clear Search
        </button>
        <button
          onClick={() => setFilter('all')}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
        >
          Clear Filter
        </button>
        <button
          onClick={() => {
            setSearchTerm('');
            setFilter('all');
            setScanGTIN('');
          }}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
        >
          Reset All
        </button>
      </div>
    </div>
  );
};

export default SearchBar;