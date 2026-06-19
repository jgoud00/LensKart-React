import React from 'react';
import { useCartStore } from '../../store/cartStore';
import { useCheckoutStore } from '../../store/checkoutStore';

const OrderSummary = () => {
  const { cartItems, getTotalPrice } = useCartStore();
  const { shippingMethod } = useCheckoutStore();
  
  const subtotal = getTotalPrice();
  // Ensure shipping cost logic aligns across checkout
  const shippingCost = shippingMethod?.price ?? (subtotal > 50 ? 0 : 10);
  const total = subtotal + shippingCost;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sticky top-28">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>
      
      <div className="space-y-4 mb-6">
        {cartItems.map((item) => (
          <div key={item.id} className="flex gap-4">
            <div className="w-16 h-16 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-2 flex-shrink-0">
              <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal" />
            </div>
            <div className="flex-grow flex flex-col justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white line-clamp-1 text-sm">{item.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
              </div>
              <p className="font-bold text-gray-900 dark:text-white text-sm">${item.price * item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-700 text-sm">
        <div className="flex justify-between text-gray-500 dark:text-gray-400">
          <span>Subtotal</span>
          <span className="font-medium text-gray-900 dark:text-white">${subtotal}</span>
        </div>
        <div className="flex justify-between text-gray-500 dark:text-gray-400">
          <span>Shipping ({shippingMethod?.name || 'Standard'})</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {shippingCost === 0 ? <span className="text-green-500">Free</span> : `$${shippingCost}`}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-100 dark:border-gray-700">
        <span className="text-base font-bold text-gray-900 dark:text-white">Total</span>
        <span className="text-2xl font-black text-blue-600 dark:text-blue-400">${total}</span>
      </div>
    </div>
  );
};

export default OrderSummary;
