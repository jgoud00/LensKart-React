import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCheckoutStore = create(
  persist(
    (set) => ({
      currentStep: 1,
      customerData: null,
      prescriptionData: null,
      shippingMethod: { id: 'standard', name: 'Standard Delivery', price: 0, time: '3-5 business days' },
      paymentMethod: null,

      setStep: (step) => set({ currentStep: step }),
      nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 4) })),
      prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),

      updateCustomerData: (data) => set({ customerData: data }),
      updatePrescriptionData: (data) => set({ prescriptionData: data }),
      updateShippingMethod: (method) => set({ shippingMethod: method }),
      updatePaymentMethod: (method) => set({ paymentMethod: method }),

      resetCheckout: () => set({
        currentStep: 1,
        customerData: null,
        prescriptionData: null,
        shippingMethod: { id: 'standard', name: 'Standard Delivery', price: 0, time: '3-5 business days' },
        paymentMethod: null,
      }),
    }),
    {
      name: 'lenskart-checkout-storage',
    }
  )
);
