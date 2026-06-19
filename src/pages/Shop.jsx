import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, PackageX } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import SortDropdown from '../components/SortDropdown';
import { products } from '../data/products';

import { useSearchStore } from '../store/searchStore';

const Shop = () => {
  // State Management
  const { searchQuery, setSearchQuery, clearSearch } = useSearchStore();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [filters, setFilters] = useState({
    categories: [],
    genders: [],
    shapes: [],
    maxPrice: 200
  });

  // Derived State (Filtering & Sorting)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    // 2. Categories
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }

    // 3. Genders
    if (filters.genders.length > 0) {
      result = result.filter(p => filters.genders.includes(p.gender));
    }

    // 4. Shapes
    if (filters.shapes.length > 0) {
      result = result.filter(p => filters.shapes.includes(p.shape));
    }

    // 5. Max Price
    result = result.filter(p => p.price <= filters.maxPrice);

    // 6. Sorting
    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
        break;
      case 'featured':
      default:
        // Keep original order
        break;
    }

    return result;
  }, [searchQuery, filters, sortBy]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Page Header */}
      <div className="mb-8 md:mb-12 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 transition-colors">
          Eyewear Collection
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl transition-colors">
          Discover our curated selection of premium frames. Filter by style, shape, and price to find your perfect match.
        </p>
      </div>

      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8 pb-6 border-b border-gray-200 dark:border-gray-800">
        
        {/* Search */}
        <div className="relative w-full sm:w-96 z-10">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search frames, styles, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Desktop Sort & Mobile Filter Toggle */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-4 z-20">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 hidden lg:block whitespace-nowrap">
            Showing <span className="text-gray-900 dark:text-white font-bold">{filteredProducts.length}</span> products
          </p>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
            
            <button 
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-1 sm:flex-none cursor-pointer"
            >
              <SlidersHorizontal size={18} />
              <span>Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative">
        
        {/* Sidebar */}
        <FilterSidebar 
          filters={filters} 
          setFilters={setFilters} 
          isMobileOpen={isMobileFilterOpen}
          setIsMobileOpen={setIsMobileFilterOpen}
        />

        {/* Product Grid Area */}
        <div className="flex-1 w-full min-h-[500px] z-0">
          
          {/* Mobile Product Count */}
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-6 lg:hidden">
            Showing <span className="text-gray-900 dark:text-white font-bold">{filteredProducts.length}</span> products
          </p>

          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div 
                key="grid"
                variants={containerVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 xl:gap-8"
              >
                {filteredProducts.map((product) => (
                  <motion.div key={product.id} variants={itemVariants} layout>
                    <ProductCard {...product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* Empty State */
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center w-full py-20 px-4 text-center bg-gray-50/50 dark:bg-gray-800/20 rounded-3xl border border-gray-100 dark:border-gray-800 border-dashed"
              >
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400 dark:text-gray-500 mb-6 shadow-inner">
                  <PackageX size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No products found</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
                  We couldn't find anything matching your current filters and search query. Try adjusting your selections.
                </p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({ categories: [], genders: [], shapes: [], maxPrice: 200 });
                  }}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-500/20 cursor-pointer"
                >
                  Reset Filters & Search
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
};

export default Shop;
