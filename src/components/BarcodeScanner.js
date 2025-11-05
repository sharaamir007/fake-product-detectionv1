import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const BarcodeScanner = ({ onScan, onClose }) => {
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanner, setScanner] = useState(null);

  useEffect(() => {
    if (isScanning && !scanner) {
      // Initialize scanner
      const html5QrcodeScanner = new Html5QrcodeScanner(
        "reader",
        { 
          fps: 10, 
          qrbox: { width: 250, height: 150 },
          // Remove the unsupported scanTypes parameter
        },
        false
      );

      const onScanSuccess = (decodedText, decodedResult) => {
        console.log(`Scan result: ${decodedText}`, decodedResult);
        
        // Stop scanning
        html5QrcodeScanner.clear().then(() => {
          setIsScanning(false);
          setScanner(null);
        }).catch(error => {
          console.error("Failed to clear scanner", error);
          setIsScanning(false);
          setScanner(null);
        });
        
        setScanResult(decodedText);
        onScan(decodedText);
      };

      const onScanFailure = (error) => {
        // Handle scan failure silently - don't log every frame
        if (error && !error.includes('NotFoundException')) {
          console.log('Scan error:', error);
        }
      };

      // Render the scanner
      html5QrcodeScanner.render(onScanSuccess, onScanFailure);
      setScanner(html5QrcodeScanner);
    }

    return () => {
      // Cleanup function
      if (scanner) {
        scanner.clear().catch(error => {
          console.error("Failed to clear scanner during cleanup", error);
        });
      }
    };
  }, [isScanning, scanner, onScan]);

  const startScanner = () => {
    setIsScanning(true);
    setScanResult(null);
  };

  const stopScanner = () => {
    if (scanner) {
      scanner.clear().catch(error => {
        console.error("Failed to clear scanner", error);
      });
    }
    setIsScanning(false);
    setScanner(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">📷 Scan Barcode/GTIN</h3>
            <button
              onClick={stopScanner}
              className="text-white hover:text-gray-200 text-2xl"
            >
              ×
            </button>
          </div>
          <p className="text-blue-100 mt-2">
            Point your camera at a barcode or QR code to scan
          </p>
        </div>

        {/* Scanner Area */}
        <div className="p-6">
          {!isScanning ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📱</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">
                Ready to Scan
              </h4>
              <p className="text-gray-600 mb-6">
                Click start to begin scanning barcodes with your camera
              </p>
              <button
                onClick={startScanner}
                className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold"
              >
                🚀 Start Scanning
              </button>
            </div>
          ) : (
            <div className="text-center">
              <div id="reader" className="w-full mb-4"></div>
              <p className="text-gray-600 text-sm">
                Positioning barcode in the frame...
              </p>
              <button
                onClick={stopScanner}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Stop Scanning
              </button>
            </div>
          )}

          {scanResult && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
              <div className="flex items-center space-x-2 text-green-700">
                <span>✅</span>
                <span className="font-semibold">Scanned Successfully!</span>
              </div>
              <p className="text-green-600 text-sm mt-1 font-mono break-all">
                {scanResult}
              </p>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 p-4 rounded-b-2xl border-t">
          <h4 className="font-semibold text-gray-700 mb-2">💡 Tips:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Ensure good lighting</li>
            <li>• Hold steady and focus camera</li>
            <li>• Position barcode within frame</li>
            <li>• Works with GTIN-13, EAN-13, UPC codes</li>
            <li>• Allow camera permissions when prompted</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BarcodeScanner;