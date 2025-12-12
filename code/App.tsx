
import React from 'react';
import { Header } from './components/Header';
import { ImageProcessor } from './components/ImageProcessor';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        <ImageProcessor />
      </main>
      <Footer />
    </div>
  );
};

export default App;
