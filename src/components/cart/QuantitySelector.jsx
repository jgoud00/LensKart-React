import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

const QuantitySelector = ({ cartItemId, quantity }) => {
  const { increaseQuantity, decreaseQuantity } = useCartStore();

  return (
    <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg p-1 w-fit">
      <button 
        onClick={() => decreaseQuantity(cartItemId)}
        className="p-1.5 hover:bg-white dark:hover:bg-gray-600 rounded-md transition-colors text-gray-600 dark:text-gray-300 cursor-pointer"
        aria-label="Decrease quantity"
      >
        <Minus size={14} />
      </button>
      <span className="w-6 text-center font-bold text-sm text-gray-900 dark:text-white">
        {quantity}
      </span>
      <button 
        onClick={() => increaseQuantity(cartItemId)}
        className="p-1.5 hover:bg-white dark:hover:bg-gray-600 rounded-md transition-colors text-gray-600 dark:text-gray-300 cursor-pointer"
        aria-label="Increase quantity"
      >
        <Plus size={14} />
      </button>
    </div>
  );
};

export default QuantitySelector;
