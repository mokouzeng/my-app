
import React from 'react';

export const Loader: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 glassmorphism rounded-lg">
      <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-lg font-semibold text-gray-200">正在处理中...</p>
      <p className="text-sm text-gray-400 mt-2">{message}</p>
    </div>
  );
};
