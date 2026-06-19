import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../../data/products';
import ProductCard from '../ProductCard';

const RelatedProducts = ({ currentProductId, category }) => {
  const scrollRef = useRef(null);

  const related = products.filter(
    (p) => p.category === category && p.id !== currentProductId
  ).slice(0, 6);

  if (related.length === 0) return null;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -350 : 350;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="pt-12 border-t border-gray-200 dark:border-gray-800">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-gray-900 dark:text-white">You Might Also Like</h2>
        <div className="hidden md:flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="p-2 rounded-full border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-blue-600 hover:border-blue-600 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:border-blue-400 transition-colors cursor-pointer"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-2 rounded-full border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-blue-600 hover:border-blue-600 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:border-blue-400 transition-colors cursor-pointer"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
      >
        {related.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="min-w-[280px] md:min-w-[320px] snap-start"
          >
            <ProductCard {...product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
