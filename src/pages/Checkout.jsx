import React, { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useCheckoutStore } from '../store/checkoutStore';
import { useCartStore } from '../store/cartStore';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '../components/checkout/StepIndicator';
import Step1Customer from '../components/checkout/Step1Customer';
import Step2Prescription from '../components/checkout/Step2Prescription';
import Step3Shipping from '../components/checkout/Step3Shipping';
import Step4Payment from '../components/checkout/Step4Payment';
import OrderSummary from '../components/checkout/OrderSummary';

const Checkout = () => {
  const { currentStep } = useCheckoutStore();
  const { cartItems } = useCartStore();
  const navigate = useNavigate();

  // Redirect to shop if cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/shop');
    }
  }, [cartItems, navigate]);

  if (cartItems.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Secure Checkout
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative">
        {/* Left Form Area */}
        <div className="flex-1 w-full">
          <StepIndicator currentStep={currentStep} />
          
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 md:p-8 overflow-hidden relative">
            <AnimatePresence mode="wait">
              {currentStep === 1 && <Step1Customer key="step1" />}
              {currentStep === 2 && <Step2Prescription key="step2" />}
              {currentStep === 3 && <Step3Shipping key="step3" />}
              {currentStep === 4 && <Step4Payment key="step4" />}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Summary Area */}
        <div className="w-full lg:w-[400px] flex-shrink-0">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
