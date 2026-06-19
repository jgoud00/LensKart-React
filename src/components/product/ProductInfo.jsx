import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Check, ShoppingCart, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

const ProductInfo = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [isAdding, setIsAdding] = useState(false);
  
  const { addToCart, openCart } = useCartStore();

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleAddToCart = () => {
    setIsAdding(true);
    // Add to Zustand store
    addToCart({ 
      id: product.id, 
      image: product.image, 
      title: product.title, 
      price: product.price,
      variant: `${selectedColor} / ${selectedSize}`
    });
    
    setTimeout(() => {
      setIsAdding(false);
      openCart();
    }, 600);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Title & Rating */}
      <div>
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">{product.category}</p>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
          {product.title}
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Star size={18} className="fill-orange-400 text-orange-400" />
            <span className="text-sm font-bold text-gray-900 dark:text-white">{product.rating}</span>
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400 underline decoration-gray-300 dark:decoration-gray-700 cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
            {product.reviews} Reviews
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-end gap-4 py-6 border-y border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <span className="text-4xl font-black text-gray-900 dark:text-white">${product.price}</span>
          {product.originalPrice && (
            <span className="text-xl font-medium text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>
        {discountPercentage > 0 && (
          <span className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-bold px-3 py-1 rounded-full mb-1">
            {discountPercentage}% OFF
          </span>
        )}
      </div>

      {/* Variants: Color */}
      {product.colors && product.colors.length > 0 && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Color</h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">{selectedColor}</span>
          </div>
          <div className="flex gap-3">
            {product.colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`relative w-12 h-12 rounded-full border-2 transition-all duration-300 cursor-pointer flex items-center justify-center ${
                  selectedColor === color 
                    ? 'border-blue-600 dark:border-blue-400 scale-110' 
                    : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                aria-label={`Select color ${color}`}
              >
                {/* Visual Swatch Mock */}
                <div 
                  className="w-8 h-8 rounded-full shadow-sm"
                  style={{
                    backgroundColor: color.toLowerCase() === 'black' || color.toLowerCase() === 'matte black' ? '#111827' :
                                    color.toLowerCase().includes('tortoise') ? '#8b4513' :
                                    color.toLowerCase() === 'gold' ? '#fbbf24' :
                                    color.toLowerCase() === 'silver' ? '#9ca3af' :
                                    color.toLowerCase() === 'clear' ? '#f3f4f6' :
                                    color.toLowerCase() === 'blue' || color.toLowerCase() === 'navy' ? '#3b82f6' :
                                    color.toLowerCase() === 'red' ? '#ef4444' :
                                    color.toLowerCase() === 'bronze' ? '#b87333' :
                                    color.toLowerCase() === 'gunmetal' ? '#53565b' :
                                    color.toLowerCase() === 'rose gold' ? '#b76e79' :
                                    color.toLowerCase().includes('green') ? '#15803d' :
                                    '#d1d5db' // default
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Variants: Size */}
      {product.sizes && product.sizes.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Frame Size</h3>
            <button className="text-sm text-blue-600 dark:text-blue-400 underline hover:no-underline cursor-pointer">
              Size Guide
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-6 py-3 rounded-xl border font-medium text-sm transition-all duration-300 cursor-pointer ${
                  selectedSize === size
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/20 dark:text-blue-300'
                    : 'border-gray-200 text-gray-700 hover:border-blue-300 dark:border-gray-700 dark:text-gray-300 dark:hover:border-gray-500'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Trust Badges */}
      <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 font-medium py-2">
        <ShieldCheck size={18} />
        <span>In Stock - Ready to ship</span>
      </div>

      {/* Add To Cart */}
      <div className="pt-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-full font-bold text-lg shadow-lg transition-colors duration-300 cursor-pointer ${
            isAdding 
              ? 'bg-green-500 text-white shadow-green-500/25' 
              : 'bg-gray-900 hover:bg-gray-800 text-white dark:bg-blue-600 dark:hover:bg-blue-700 dark:shadow-blue-600/25'
          }`}
        >
          {isAdding ? (
            <>
              <Check size={24} className="animate-in zoom-in duration-300" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingCart size={24} />
              <span>Add to Cart</span>
            </>
          )}
        </motion.button>
      </div>

    </div>
  );
};

export default ProductInfo;
