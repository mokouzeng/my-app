
import React from 'react';
import { DownloadIcon } from './icons';

interface ImageCardProps {
  title: string;
  imageSrc: string;
  imageName: string;
  showDownload?: boolean;
}

export const ImageCard: React.FC<ImageCardProps> = ({ title, imageSrc, imageName, showDownload = false }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageSrc;
    const nameParts = imageName.split('.');
    const extension = nameParts.pop() || 'png';
    const name = nameParts.join('.') || 'image';
    link.download = `${name}-processed.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full glassmorphism rounded-xl overflow-hidden flex flex-col">
      <div className="p-4 border-b border-gray-700/50 flex justify-between items-center">
        <h3 className="font-semibold text-gray-300">{title}</h3>
        {showDownload && (
          <button
            onClick={handleDownload}
            aria-label="下载图片"
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
          >
            <DownloadIcon className="w-4 h-4" />
            下载
          </button>
        )}
      </div>
      <div className="p-4 flex-grow flex items-center justify-center bg-gray-900/50 min-h-[200px]">
        <img src={imageSrc} alt={title} className="max-w-full max-h-full object-contain rounded-md" style={{maxHeight: '50vh'}}/>
      </div>
    </div>
  );
};
