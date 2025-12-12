
import { ImageFile } from '../types';

export const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

export const processFile = async (file: File): Promise<ImageFile> => {
  const base64 = await toBase64(file);
  return { file, base64, name: file.name };
};
