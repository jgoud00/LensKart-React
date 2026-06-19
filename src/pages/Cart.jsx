import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import CouponForm from '../components/cart/CouponForm';
import EmptyCart from '../components/cart/EmptyCart';
import RelatedProducts from '../components/product/RelatedProducts';

const Cart = () => {
  const { cartItems } = useCartStore();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 min-h-[70vh] flex flex-col justify-center">
        <EmptyCart closeCart={() => {}} />
        <div className="mt-16">
          <RelatedProducts currentProductId={null} category="Eyeglasses" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex items-center gap-2 mb-8">
        <button 
          onClick={() => navigate('/shop')}
          className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors flex items-center gap-1 font-medium cursor-pointer"
        >
          <ArrowLeft size={18} />
          <span>Back to Shop</span>
        </button>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">Shopping Cart</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">{cartItems.length} items in your cart</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Cart Items */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4">
            {cartItems.map((item, index) => (
              <motion.div
                key={item.cartItemId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CartItem item={item} />
              </motion.div>
            ))}
          </div>
          
          <div className="pt-8">
            <CouponForm />
          </div>
        </div>

        {/* Right Column: Summary & Checkout */}
        <div className="lg:col-span-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-gray-700 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 pb-4 border-b border-gray-100 dark:border-gray-700">
              Order Summary
            </h2>
            
            <CartSummary />

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <ShieldCheck size={16} className="text-green-500" />
                <span>Secure SSL encrypted checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      <div className="mt-24">
        <RelatedProducts currentProductId={null} category="Sunglasses" />
      </div>
    </div>
  );
};

export default Cart;
