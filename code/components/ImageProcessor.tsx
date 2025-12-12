
import React, { useState, useRef, DragEvent } from 'react';
import { useImageProcessor } from '../hooks/useImageProcessor';
import { processFile } from '../utils/file';
import { ImageFile } from '../types';
import { ImageCard } from './ImageCard';
import { Loader } from './Loader';
import { UploadIcon, MagicWandIcon, XCircleIcon } from './icons';

export const ImageProcessor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const { processImage, processedImage, isLoading, error, loadingMessage, reset } = useImageProcessor();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (files: FileList | null) => {
    if (files && files[0]) {
      if (!files[0].type.startsWith('image/')) {
        alert('请上传图片文件 (JPEG, PNG, GIF, WEBP)。');
        return;
      }
      reset(); // Reset processor state
      const image = await processFile(files[0]);
      setOriginalImage(image);
    }
  };

  const handleProcessClick = () => {
    if (originalImage) {
      processImage(originalImage);
    }
  };
  
  const handleResetClick = () => {
      setOriginalImage(null);
      reset();
      if(fileInputRef.current) {
          fileInputRef.current.value = "";
      }
  }

  const onDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  const renderContent = () => {
    if (isLoading) {
      return <Loader message={loadingMessage} />;
    }
    if (error) {
      return (
        <div className="text-center p-8 glassmorphism rounded-lg">
          <XCircleIcon className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <p className="text-lg font-semibold text-red-400">处理出错</p>
          <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">{error}</p>
        </div>
      );
    }
    if (originalImage) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <ImageCard title="原始图片" imageSrc={originalImage.base64} imageName={originalImage.name} />
          {processedImage ? (
            <ImageCard title="处理后" imageSrc={processedImage} imageName={originalImage.name} showDownload={true} />
          ) : (
            <div className="w-full glassmorphism rounded-xl flex items-center justify-center p-8 min-h-[200px]">
                <p className="text-gray-400">点击“开始处理”按钮生成图片</p>
            </div>
          )}
        </div>
      );
    }
    return null; // Uploader is always visible below
  };

  return (
    <div className="w-full max-w-6xl flex flex-col items-center gap-8">
      {!originalImage && (
         <div
            onDragEnter={onDragEnter}
            onDragLeave={onDragLeave}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Upload an image"
            className={`w-full max-w-2xl p-10 border-2 border-dashed border-gray-600 rounded-xl text-center cursor-pointer transition-all duration-300 ${isDragging ? 'drag-area-highlight' : 'hover:border-blue-500 hover:bg-gray-800/50'}`}
        >
            <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => handleFileChange(e.target.files)}
                accept="image/png, image/jpeg, image/gif, image/webp"
                className="hidden"
                aria-hidden="true"
            />
            <UploadIcon className="w-12 h-12 mx-auto text-gray-500 mb-4" />
            <p className="text-lg font-semibold text-gray-300">拖拽图片到这里，或点击选择文件</p>
            <p className="text-sm text-gray-500 mt-1">支持 PNG, JPG, WEBP 等格式</p>
        </div>
      )}

      {originalImage && !isLoading && (
        <div className="flex items-center gap-4 p-4 rounded-lg glassmorphism">
            <button
                onClick={handleProcessClick}
                disabled={isLoading}
                className="flex items-center gap-2 px-6 py-3 text-lg font-semibold bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
                <MagicWandIcon className="w-6 h-6" />
                开始处理
            </button>
            <button
                onClick={handleResetClick}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-600 hover:bg-gray-700 rounded-md transition-colors duration-200"
            >
                <XCircleIcon className="w-5 h-5" />
                更换图片
            </button>
        </div>
      )}

      <div className="w-full flex justify-center">
        {renderContent()}
      </div>
    </div>
  );
};
