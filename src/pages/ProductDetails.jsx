import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductGallery from '../components/product/ProductGallery';
import ProductInfo from '../components/product/ProductInfo';
import ProductTabs from '../components/product/ProductTabs';
import RelatedProducts from '../components/product/RelatedProducts';
import ProductDetailsSkeleton from '../components/product/ProductDetailsSkeleton';
import { ArrowLeft } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate network fetch
    setLoading(true);
    const timer = setTimeout(() => {
      const foundProduct = products.find(p => p.id === parseInt(id));
      setProduct(foundProduct || null);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 600);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4">Product Not Found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
            We couldn't find the product you're looking for. It may have been removed or the link is invalid.
          </p>
          <button 
            onClick={() => navigate('/shop')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-all shadow-md mx-auto"
          >
            <ArrowLeft size={20} />
            Back to Shop
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
    >
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm font-medium text-gray-500 dark:text-gray-400">
        <ol className="flex items-center space-x-2">
          <li><button onClick={() => navigate('/')} className="hover:text-blue-600 dark:hover:text-blue-400">Home</button></li>
          <li><span className="mx-1">/</span></li>
          <li><button onClick={() => navigate('/shop')} className="hover:text-blue-600 dark:hover:text-blue-400">Shop</button></li>
          <li><span className="mx-1">/</span></li>
          <li className="text-gray-900 dark:text-white truncate" aria-current="page">{product.title}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 mb-16">
        <ProductGallery images={product.images || [product.image]} title={product.title} badge={product.badge} />
        <ProductInfo product={product} />
      </div>

      <ProductTabs product={product} />
      <RelatedProducts currentProductId={product.id} category={product.category} />
    </motion.div>
  );
};

export default ProductDetails;
