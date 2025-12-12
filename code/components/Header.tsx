
import React from 'react';
import { MagicWandIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="py-6 text-center border-b border-gray-700/50">
      <div className="flex items-center justify-center gap-3">
        <MagicWandIcon className="w-8 h-8 text-blue-400" />
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          AI 图片去水印工具
        </h1>
      </div>
      <p className="mt-2 text-gray-400 max-w-2xl mx-auto px-4">
        上传图片，让人工智能为您移除水印和文字，操作简单，效果惊艳。
      </p>
    </header>
  );
};
