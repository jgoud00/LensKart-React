import React from 'react';
import { useCartStore } from '../../store/cartStore';

const CartSummary = () => {
  const { getTotals, appliedCoupon, discountPercent } = useCartStore();
  const { subtotal, shipping, discountAmount, total } = getTotals();

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-gray-500 dark:text-gray-400">
        <span>Subtotal</span>
        <span className="font-medium text-gray-900 dark:text-white">₹{subtotal}</span>
      </div>
      
      {appliedCoupon && (
        <div className="flex justify-between text-green-600 dark:text-green-400 font-medium">
          <span>Discount ({discountPercent * 100}%)</span>
          <span>-₹{discountAmount}</span>
        </div>
      )}

      <div className="flex justify-between text-gray-500 dark:text-gray-400">
        <span>Shipping</span>
        <span className="font-medium text-green-500">
          {shipping === 0 ? 'FREE' : `₹${shipping}`}
        </span>
      </div>
      
      <div className="border-t border-gray-100 dark:border-gray-800 pt-4 flex justify-between items-center">
        <span className="font-bold text-gray-900 dark:text-white">Estimated Total</span>
        <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
          ₹{total}
        </span>
      </div>
    </div>
  );
};

export default CartSummary;
