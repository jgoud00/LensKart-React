import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Zap } from 'lucide-react';
import { useCheckoutStore } from '../../store/checkoutStore';

const shippingOptions = [
  { id: 'standard', name: 'Standard Delivery', time: '3-5 business days', price: 0, icon: Truck },
  { id: 'express', name: 'Express Delivery', time: '1-2 business days', price: 25, icon: Zap }
];

const Step3Shipping = () => {
  const { shippingMethod, updateShippingMethod, nextStep, prevStep } = useCheckoutStore();

  const handleSelect = (method) => {
    updateShippingMethod(method);
  };

  const onNext = () => {
    if (shippingMethod) nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Shipping Method</h2>
      
      <div className="space-y-4">
        {shippingOptions.map((option) => {
          const isSelected = shippingMethod?.id === option.id;
          const Icon = option.icon;
          
          return (
            <div 
              key={option.id}
              onClick={() => handleSelect(option)}
              className={`flex items-center justify-between p-4 sm:p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                isSelected 
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className={`font-bold text-lg ${isSelected ? 'text-blue-900 dark:text-blue-100' : 'text-gray-900 dark:text-white'}`}>
                    {option.name}
                  </h3>
                  <p className={`text-sm ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-gray-500 dark:text-gray-400'}`}>
                    {option.time}
                  </p>
                </div>
              </div>
              <div className={`text-lg font-black ${isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'}`}>
                {option.price === 0 ? 'Free' : `$${option.price}`}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-8 mt-8 border-t border-gray-100 dark:border-gray-800 flex justify-between">
        <button 
          type="button"
          onClick={prevStep}
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-bold py-3 px-6 rounded-xl transition-colors cursor-pointer"
        >
          Back
        </button>
        <button 
          type="button"
          onClick={onNext}
          disabled={!shippingMethod}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer"
        >
          Continue to Payment
        </button>
      </div>
    </motion.div>
  );
};

export default Step3Shipping;
