import React from 'react';
import { useError } from '../context/ErrorContext';

const ErrorDisplay: React.FC = () => {
  const { error, clearError } = useError();

  if (!error.message) return null;

  const getErrorClass = () => {
    switch (error.type) {
      case 'error':
        return 'bg-red-100 border border-red-400 text-red-700';
      case 'warning':
        return 'bg-yellow-100 border border-yellow-400 text-yellow-700';
      case 'info':
        return 'bg-blue-100 border border-blue-400 text-blue-700';
      default:
        return 'bg-red-100 border border-red-400 text-red-700';
    }
  };

  return (
    <div className={`fixed top-4 right-4 p-4 rounded shadow-lg z-50 ${getErrorClass()}`}>
      <div className="flex items-center justify-between">
        <span>{error.message}</span>
        <button 
          onClick={clearError}
          className="ml-4 text-lg font-bold"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default ErrorDisplay;