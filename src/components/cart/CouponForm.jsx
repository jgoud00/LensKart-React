import React, { useState } from 'react';
import { useCartStore } from '../../store/cartStore';
import { Tag, X, Check } from 'lucide-react';

const CouponForm = () => {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const { applyCoupon, removeCoupon, appliedCoupon } = useCartStore();

  const handleApply = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    const result = applyCoupon(code);
    setStatus({
      type: result.success ? 'success' : 'error',
      message: result.message
    });
    if (result.success) setCode('');
  };

  const handleRemove = () => {
    removeCoupon();
    setStatus({ type: '', message: '' });
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4 md:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4 text-gray-900 dark:text-white">
        <Tag size={18} />
        <h3 className="font-bold">Apply Coupon</h3>
      </div>
      
      {appliedCoupon ? (
        <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3">
          <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-bold">
            <Check size={18} />
            <span>{appliedCoupon}</span>
          </div>
          <button 
            onClick={handleRemove}
            className="text-green-600 dark:text-green-400 hover:text-green-800 hover:bg-green-100 dark:hover:bg-green-900 p-1 rounded-md transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter promo code"
            className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
          />
          <button 
            type="submit"
            className="bg-gray-900 dark:bg-gray-600 text-white hover:bg-gray-800 dark:hover:bg-gray-500 font-bold px-6 py-3 rounded-xl transition-colors cursor-pointer"
          >
            Apply
          </button>
        </form>
      )}

      {status.message && !appliedCoupon && (
        <p className={`mt-3 text-sm font-medium ${status.type === 'error' ? 'text-red-500' : 'text-green-500'}`}>
          {status.message}
        </p>
      )}
      
      {!appliedCoupon && (
        <div className="mt-4 flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {['SAVE10', 'SAVE20', 'LENSKART25'].map(c => (
            <button
              key={c}
              onClick={() => setCode(c)}
              className="whitespace-nowrap text-xs font-bold bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800 px-3 py-1.5 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors cursor-pointer"
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CouponForm;
