import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import ReviewCard from './ReviewCard';

const tabs = ['Description', 'Specifications', 'Reviews'];

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="mb-16">
      {/* Tab Headers */}
      <div className="flex border-b border-gray-200 dark:border-gray-800 mb-8 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative pb-4 px-6 text-lg font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab 
                ? 'text-blue-600 dark:text-blue-400' 
                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 dark:bg-blue-400 rounded-t-full"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[200px]">
        <AnimatePresence mode="wait">
          {activeTab === 'Description' && (
            <motion.div
              key="description"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg max-w-3xl"
            >
              <p className="mb-4">{product.description}</p>
              <p>
                Experience premium quality with our {product.title}. Carefully crafted for maximum comfort and style, 
                this piece belongs in every modern wardrobe. The robust build quality ensures longevity while the 
                ergonomic design provides all-day comfort.
              </p>
            </motion.div>
          )}

          {activeTab === 'Specifications' && (
            <motion.div
              key="specifications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {product.specifications ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex flex-col py-3 border-b border-gray-100 dark:border-gray-800">
                      <span className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white text-lg">
                        {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No specifications available for this product.</p>
              )}
            </motion.div>
          )}

          {activeTab === 'Reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start mb-8 max-w-4xl">
                {/* Review Summary */}
                <div className="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-3xl min-w-[250px] text-center border border-blue-100 dark:border-blue-900/50">
                  <h3 className="text-5xl font-black text-gray-900 dark:text-white mb-2">{product.rating}</h3>
                  <div className="flex justify-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={20} 
                        className={i < Math.floor(product.rating) ? 'fill-orange-400 text-orange-400' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'} 
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">Based on {product.reviews} reviews</p>
                </div>
                
                {/* Review List */}
                <div className="flex-1 w-full">
                  {product.detailedReviews && product.detailedReviews.length > 0 ? (
                    product.detailedReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))
                  ) : (
                    <p className="text-gray-500 italic">No detailed reviews available yet.</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProductTabs;
