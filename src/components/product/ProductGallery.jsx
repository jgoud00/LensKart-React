import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductGallery = ({ images, title, badge }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Main Image Container */}
      <div 
        className="relative w-full h-[400px] md:h-[500px] bg-white dark:bg-gray-800 rounded-3xl overflow-hidden cursor-crosshair border border-gray-100 dark:border-gray-700 shadow-sm"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => {
          setIsZoomed(false);
          setMousePos({ x: 50, y: 50 });
        }}
        onMouseMove={handleMouseMove}
      >
        {badge && (
          <span className="absolute top-4 left-4 z-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-blue-600 dark:text-blue-400 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
            {badge}
          </span>
        )}
        
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={images[activeIndex] || images[0]}
            alt={`${title} - view ${activeIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              scale: isZoomed ? 2 : 1,
              transformOrigin: `${mousePos.x}% ${mousePos.y}%`
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              opacity: { duration: 0.3 },
              scale: { duration: 0.3, ease: "easeOut" }
            }}
            className="w-full h-full object-contain p-8 mix-blend-multiply dark:mix-blend-normal"
          />
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-xl bg-white dark:bg-gray-800 overflow-hidden transition-all duration-300 cursor-pointer ${
                activeIndex === index 
                  ? 'ring-2 ring-blue-600 ring-offset-2 ring-offset-gray-50 dark:ring-offset-gray-900' 
                  : 'border border-gray-200 dark:border-gray-700 hover:border-blue-400 opacity-70 hover:opacity-100'
              }`}
            >
              <img 
                src={img} 
                alt={`${title} thumbnail ${index + 1}`}
                className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal p-2 pointer-events-none"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
