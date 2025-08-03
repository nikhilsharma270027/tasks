import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md mx-auto">
      <div className="flex items-center">
        <AlertCircle className="w-6 h-6 text-red-500 mr-3" />
        <div>
          <h3 className="text-red-800 font-semibold">Error</h3>
          <p className="text-red-600 mt-1">{message}</p>
        </div>
      </div>
    </div>
  );
};