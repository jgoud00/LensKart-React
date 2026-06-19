import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Check } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

const ProductCard = ({ 
  id,
  image, 
  title, 
  description, 
  price, 
  originalPrice, 
  badge, 
  rating = 4.5, 
  reviews = 0 
}) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  
  const { addToCart, openCart } = useCartStore();

  // Calculate discount percentage
  const discountPercentage = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    setIsAdding(true);
    
    // Add to Zustand store
    addToCart({ id, image, title, price });
    
    // Show success state briefly then open drawer
    setTimeout(() => {
      setIsAdding(false);
      openCart();
    }, 600);
  };

  return (
    <div 
      className="relative flex flex-col bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 group h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Badges & Wishlist */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
        <div className="flex flex-col gap-2">
          {badge && (
            <span className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-blue-600 dark:text-blue-400 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
              {badge}
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
              -{discountPercentage}%
            </span>
          )}
        </div>
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${
            isWishlisted 
              ? 'bg-red-50 dark:bg-red-900/30 text-red-500' 
              : 'bg-white/80 dark:bg-gray-900/80 text-gray-500 hover:text-red-500 dark:text-gray-400'
          } shadow-sm cursor-pointer`}
          aria-label="Add to wishlist"
        >
          <Heart 
            size={18} 
            className={`transition-all duration-300 ${isWishlisted ? 'fill-red-500 scale-110' : 'scale-100 hover:scale-110'}`} 
          />
        </button>
      </div>

      {/* Image Section */}
      <div className="relative w-full h-64 bg-gray-50 dark:bg-gray-700/50 overflow-hidden p-6 flex items-center justify-center cursor-pointer">
        <Link to={`/shop/${id}`} className="absolute inset-0 z-0"></Link>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal transition-transform duration-700 group-hover:scale-110 relative z-0 pointer-events-none"
        />
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <Star size={14} className="fill-orange-400 text-orange-400" />
          <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{rating}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">({reviews})</span>
        </div>

        {/* Title & Desc */}
        <Link to={`/shop/${id}`} className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">
            {title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 flex-grow">
          {description}
        </p>

        {/* Price & Actions */}
        <div className="flex items-end justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-gray-900 dark:text-white">${price}</span>
              {originalPrice && (
                <span className="text-sm font-medium text-gray-400 line-through">${originalPrice}</span>
              )}
            </div>
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`flex items-center justify-center p-3 rounded-xl transition-all duration-300 shadow-md cursor-pointer ${
              isAdding 
                ? 'bg-green-500 text-white scale-105' 
                : 'bg-gray-900 hover:bg-blue-600 dark:bg-white dark:text-gray-900 dark:hover:bg-blue-500 text-white hover:scale-105 active:scale-95'
            }`}
            aria-label="Add to cart"
          >
            {isAdding ? (
              <Check size={18} className="animate-in zoom-in duration-300" />
            ) : (
              <ShoppingCart size={18} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
