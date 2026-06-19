import React from 'react';
import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore } from '../../store/cartStore';
import QuantitySelector from './QuantitySelector';

const CartItem = ({ item }) => {
  const { removeFromCart } = useCartStore();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className="flex gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 w-full"
    >
      {/* Image */}
      <div className="w-24 h-24 rounded-xl bg-gray-50 dark:bg-gray-700/50 overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal" 
        />
      </div>

      {/* Item Details */}
      <div className="flex flex-col flex-grow justify-between">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white line-clamp-1">{item.title}</h4>
            {item.variant && item.variant !== 'default' && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {item.variant.replace(' / ', ' • ')}
              </p>
            )}
            <p className="text-sm font-medium text-gray-900 dark:text-gray-300 mt-1">₹{item.price}</p>
          </div>
          <button 
            onClick={() => removeFromCart(item.cartItemId)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
            aria-label="Remove item"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <QuantitySelector cartItemId={item.cartItemId} quantity={item.quantity} />
          <span className="font-black text-blue-600 dark:text-blue-400">
            ₹{item.price * item.quantity}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
