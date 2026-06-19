import React from 'react';

const ProductDetailsSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 animate-pulse">
      {/* Breadcrumb Skeleton */}
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-48 mb-8"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 mb-16">
        
        {/* Gallery Skeleton */}
        <div className="flex flex-col gap-4">
          <div className="w-full h-[400px] md:h-[500px] bg-gray-200 dark:bg-gray-800 rounded-3xl"></div>
          <div className="flex gap-4 overflow-x-hidden">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-gray-200 dark:bg-gray-800 rounded-xl"></div>
            ))}
          </div>
        </div>

        {/* Info Skeleton */}
        <div className="flex flex-col gap-6">
          <div>
            <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3"></div>
          </div>
          
          <div className="flex items-center gap-4 py-4 border-y border-gray-100 dark:border-gray-800">
            <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-32"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-20"></div>
          </div>

          <div className="space-y-4">
            <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-24 mb-2"></div>
            <div className="flex gap-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800"></div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-24 mb-2"></div>
            <div className="flex gap-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-24 h-12 rounded-xl bg-gray-200 dark:bg-gray-800"></div>
              ))}
            </div>
          </div>

          <div className="pt-6">
            <div className="w-full h-14 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Tabs Skeleton */}
      <div className="mb-16">
        <div className="flex border-b border-gray-200 dark:border-gray-800 mb-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-10 w-32 bg-gray-200 dark:bg-gray-800 rounded-t-lg mr-4"></div>
          ))}
        </div>
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-4/6"></div>
        </div>
      </div>

    </div>
  );
};

export default ProductDetailsSkeleton;
