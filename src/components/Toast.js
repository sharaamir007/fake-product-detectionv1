import React from 'react';

const Toast = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`px-6 py-3 rounded-lg shadow-lg border-l-4 ${
            toast.type === 'success' 
              ? 'bg-green-100 border-green-500 text-green-700' 
              : toast.type === 'error'
              ? 'bg-red-100 border-red-500 text-red-700'
              : 'bg-blue-100 border-blue-500 text-blue-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span>{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Toast;