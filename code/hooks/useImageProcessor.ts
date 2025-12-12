
import { useState } from 'react';
import { GoogleGenAI, Modality, GenerateContentResponse } from '@google/genai';
import { ImageFile } from '../types';

const API_KEY = process.env.API_KEY;

export const useImageProcessor = () => {
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('');

  const processImage = async (imageFile: ImageFile) => {
    if (!API_KEY) {
      setError("错误：API 密钥未在环境中配置。");
      return;
    }

    setIsLoading(true);
    setError(null);
    setProcessedImage(null);
    setLoadingMessage('正在初始化 AI 模型...');

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY, vertexai: true });

      const mimeType = imageFile.file.type;
      // The toBase64 util function returns a data URL, so we need to extract the base64 part.
      const base64Data = imageFile.base64.split(',')[1];

      setLoadingMessage('正在上传图片并发送请求...');
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
          role: 'user',
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: '请移除这张图片中的所有水印和文字。请不要添加任何东西，只移除元素。',
            },
          ],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });
      
      setLoadingMessage('正在处理 AI 返回的图片...');

      let foundImage = false;
      if (response.candidates && response.candidates.length > 0) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              const processedBase64 = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
              setProcessedImage(processedBase64);
              foundImage = true;
              break;
            }
          }
      }

      if (!foundImage) {
        const textResponse = response.text;
        if (textResponse) {
            setError(`AI 未能生成图片，返回信息: ${textResponse}`);
        } else {
            setError('AI 未能生成图片，请检查图片内容或稍后重试。可能是图片不符合安全政策。');
        }
      }

    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : '发生了未知错误。';
      setError(`处理失败: ${errorMessage}`);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const reset = () => {
    setProcessedImage(null);
    setIsLoading(false);
    setError(null);
    setLoadingMessage('');
  };

  return { processImage, processedImage, isLoading, error, loadingMessage, reset };
};
