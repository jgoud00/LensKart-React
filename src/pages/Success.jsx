import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useCheckoutStore } from '../store/checkoutStore';

const Success = () => {
  const { clearCart } = useCartStore();
  const { resetCheckout } = useCheckoutStore();
  const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  useEffect(() => {
    // Clear stores upon successful checkout
    clearCart();
    resetCheckout();
    window.scrollTo(0, 0);
  }, [clearCart, resetCheckout]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-lg w-full bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 p-8 md:p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500"
        >
          <CheckCircle2 size={48} strokeWidth={2.5} />
        </motion.div>

        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
          Order Confirmed!
        </h1>
        
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
          Thank you for shopping with LensKart. Your premium eyewear is being prepared for dispatch.
        </p>

        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 mb-8 flex items-center gap-4 justify-center border border-gray-100 dark:border-gray-700">
          <Package className="text-blue-600 dark:text-blue-400" />
          <div className="text-left">
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Order Reference</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{orderId}</p>
          </div>
        </div>

        <Link to="/shop">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 group">
            <span>Continue Shopping</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Success;
