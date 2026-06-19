import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, Smartphone } from 'lucide-react';
import { useCheckoutStore } from '../../store/checkoutStore';

const paymentOptions = [
  { id: 'card', name: 'Credit / Debit Card', icon: CreditCard },
  { id: 'upi', name: 'UPI', icon: Smartphone },
  { id: 'cod', name: 'Cash on Delivery', icon: Banknote },
];

const Step4Payment = () => {
  const navigate = useNavigate();
  const { paymentMethod, updatePaymentMethod, prevStep } = useCheckoutStore();

  const handleSelect = (method) => {
    updatePaymentMethod(method);
  };

  const handlePlaceOrder = () => {
    // In a real app, API call goes here
    navigate('/success');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>
      
      <div className="space-y-4 mb-8">
        {paymentOptions.map((option) => {
          const isSelected = paymentMethod?.id === option.id;
          const Icon = option.icon;
          
          return (
            <div 
              key={option.id}
              onClick={() => handleSelect(option)}
              className={`flex items-center gap-4 p-4 sm:p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                isSelected 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className={`p-3 rounded-xl ${isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
                <Icon size={24} />
              </div>
              <h3 className={`font-bold text-lg ${isSelected ? 'text-blue-900 dark:text-blue-100' : 'text-gray-900 dark:text-white'}`}>
                {option.name}
              </h3>
            </div>
          );
        })}
      </div>

      {paymentMethod?.id === 'card' && (
        <div className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 mb-8 space-y-4 animate-in fade-in zoom-in duration-300">
          <input type="text" placeholder="Card Number" className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-white" />
          <div className="flex gap-4">
            <input type="text" placeholder="MM/YY" className="w-1/2 px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-white" />
            <input type="text" placeholder="CVC" className="w-1/2 px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-white" />
          </div>
        </div>
      )}

      {paymentMethod?.id === 'upi' && (
        <div className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 mb-8 animate-in fade-in zoom-in duration-300">
          <input type="text" placeholder="Enter UPI ID (e.g., name@okbank)" className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-white" />
        </div>
      )}

      <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-between">
        <button 
          type="button"
          onClick={prevStep}
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-bold py-3 px-6 rounded-xl transition-colors cursor-pointer"
        >
          Back
        </button>
        <button 
          onClick={handlePlaceOrder}
          disabled={!paymentMethod}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer"
        >
          Place Order
        </button>
      </div>
    </motion.div>
  );
};

export default Step4Payment;
