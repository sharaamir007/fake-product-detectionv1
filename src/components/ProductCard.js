import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className={`group relative bg-white rounded-2xl shadow-lg border-2 overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
      product.isGenuine ? 'border-green-200 hover:border-green-400' : 'border-red-200 hover:border-red-400'
    }`}>
      {/* Status Badge */}
      <div className={`absolute top-4 right-4 px-4 py-2 rounded-full text-white font-bold text-sm z-10 ${
        product.isGenuine 
          ? 'bg-gradient-to-r from-green-500 to-green-600' 
          : 'bg-gradient-to-r from-red-500 to-red-600'
      }`}>
        {product.isGenuine ? '✅ GENUINE' : '❌ FAKE'}
      </div>

      <div className="p-6">
        {/* Product Image Placeholder */}
        <div className={`w-full h-32 rounded-xl mb-4 flex items-center justify-center ${
          product.isGenuine ? 'bg-green-50' : 'bg-red-50'
        }`}>
          <span className={`text-4xl ${
            product.isGenuine ? 'text-green-400' : 'text-red-400'
          }`}>
            {product.isGenuine ? '🛡️' : '⚠️'}
          </span>
        </div>

        {/* Product Info */}
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.productName}
        </h3>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-600">Brand:</span>
            <span className="text-gray-800 font-medium">{product.brand}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-600">Category:</span>
            <span className="text-gray-800">{product.category}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-600">GTIN:</span>
            <span className="font-mono bg-gray-100 px-3 py-1 rounded-lg text-blue-600 font-bold">
              {product.gtin}
            </span>
          </div>
        </div>

        {/* Verification Message */}
        <div className={`mt-4 pt-4 border-t ${
          product.isGenuine ? 'border-green-200' : 'border-red-200'
        }`}>
          <p className={`text-center font-semibold ${
            product.isGenuine ? 'text-green-600' : 'text-red-600'
          }`}>
            {product.isGenuine 
              ? '✓ Verified Authentic Product' 
              : '⚠ Potential Counterfeit Product'
            }
          </p>
        </div>
      </div>

      {/* Hover Effect Gradient */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity ${
        product.isGenuine ? 'from-green-400 to-blue-400' : 'from-red-400 to-orange-400'
      }`}></div>
    </div>
  );
};

export default ProductCard;