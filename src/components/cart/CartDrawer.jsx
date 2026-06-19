import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useNavigate } from 'react-router-dom';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';
import CartSummary from './CartSummary';

const CartDrawer = () => {
  const navigate = useNavigate();
  const { 
    isCartOpen, 
    closeCart, 
    cartItems 
  } = useCartStore();

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  // Last 3 added items (simplistic logic: reverse the array and take 3)
  const recentItems = [...cartItems].reverse().slice(0, 3);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm z-50"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-[450px] bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                  <ShoppingBag size={20} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Cart</h2>
              </div>
              <button 
                onClick={closeCart}
                className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Content */}
            <div className="flex-grow overflow-y-auto bg-gray-50/50 dark:bg-gray-900/50">
              {cartItems.length === 0 ? (
                <EmptyCart closeCart={closeCart} />
              ) : (
                <div className="p-6 space-y-6">
                  <AnimatePresence>
                    {cartItems.map((item) => (
                      <CartItem key={item.cartItemId} item={item} />
                    ))}
                  </AnimatePresence>
                  
                  {/* Recently Added Section inside drawer */}
                  {recentItems.length > 0 && (
                    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                      <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                        Recently Added
                      </h4>
                      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                        {recentItems.map(item => (
                          <div key={`recent-${item.cartItemId}`} className="w-20 flex-shrink-0 text-center">
                            <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm border border-gray-100 dark:border-gray-700 mb-2">
                              <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                            </div>
                            <p className="text-xs text-gray-900 dark:text-gray-300 truncate">{item.title}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 p-6 z-10 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
                <div className="mb-6">
                  <CartSummary />
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      closeCart();
                      navigate('/cart');
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer group"
                  >
                    <span>View Full Cart & Checkout</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={closeCart}
                    className="w-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold py-4 px-6 rounded-xl transition-all active:scale-[0.98] cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
