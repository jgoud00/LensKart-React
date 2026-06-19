import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyCart = ({ closeCart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-full p-8 text-center"
    >
      <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400 dark:text-gray-500 mb-6 shadow-inner">
        <ShoppingBag size={48} strokeWidth={1.5} />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h3>
      <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-[250px] mx-auto">
        Looks like you haven't added any eyewear to your cart yet.
      </p>
      <Link to="/shop" onClick={closeCart}>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer">
          Continue Shopping
        </button>
      </Link>
    </motion.div>
  );
};

export default EmptyCart;
