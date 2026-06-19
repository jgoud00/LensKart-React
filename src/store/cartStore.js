import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const COUPONS = {
  SAVE10: 0.10,
  SAVE20: 0.20,
  LENSKART25: 0.25
};

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      isCartOpen: false,
      appliedCoupon: null,
      discountPercent: 0,

      // Drawer Actions
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      // Cart Actions
      addToCart: (product) => {
        set((state) => {
          // Generate a unique cartItemId using ID + variant
          const cartItemId = `${product.id}-${product.variant || 'default'}`;
          const existingItemIndex = state.cartItems.findIndex(item => item.cartItemId === cartItemId);
          
          if (existingItemIndex >= 0) {
            // Item exists, increment quantity
            const updatedItems = [...state.cartItems];
            updatedItems[existingItemIndex].quantity += 1;
            return { cartItems: updatedItems };
          } else {
            // Item does not exist, add with quantity 1
            return { cartItems: [...state.cartItems, { ...product, cartItemId, quantity: 1 }] };
          }
        });
      },

      removeFromCart: (cartItemId) => {
        set((state) => ({
          cartItems: state.cartItems.filter(item => item.cartItemId !== cartItemId)
        }));
      },

      increaseQuantity: (cartItemId) => {
        set((state) => ({
          cartItems: state.cartItems.map(item => 
            item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
          )
        }));
      },

      decreaseQuantity: (cartItemId) => {
        set((state) => {
          const item = state.cartItems.find(i => i.cartItemId === cartItemId);
          if (item && item.quantity > 1) {
            return {
              cartItems: state.cartItems.map(i => 
                i.cartItemId === cartItemId ? { ...i, quantity: i.quantity - 1 } : i
              )
            };
          } else {
            // Remove item if quantity drops below 1
            return {
              cartItems: state.cartItems.filter(i => i.cartItemId !== cartItemId)
            };
          }
        });
      },

      updateQuantity: (cartItemId, qty) => {
        if (qty <= 0) {
          get().removeFromCart(cartItemId);
          return;
        }
        set((state) => ({
          cartItems: state.cartItems.map(item => 
            item.cartItemId === cartItemId ? { ...item, quantity: qty } : item
          )
        }));
      },

      clearCart: () => set({ cartItems: [], appliedCoupon: null, discountPercent: 0 }),

      applyCoupon: (code) => {
        const uppercaseCode = code.toUpperCase();
        if (COUPONS[uppercaseCode]) {
          set({ appliedCoupon: uppercaseCode, discountPercent: COUPONS[uppercaseCode] });
          return { success: true, message: `Coupon ${uppercaseCode} applied successfully!` };
        } else {
          return { success: false, message: 'Invalid coupon code.' };
        }
      },

      removeCoupon: () => set({ appliedCoupon: null, discountPercent: 0 }),

      // Computed properties (getters)
      getTotalItems: () => {
        return get().cartItems.reduce((total, item) => total + item.quantity, 0);
      },

      getTotals: () => {
        const { cartItems, discountPercent } = get();
        const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        let shipping = 0;
        if (subtotal > 0 && subtotal < 999) {
          shipping = 99;
        }

        const discountAmount = subtotal * discountPercent;
        const total = (subtotal - discountAmount) + shipping;

        return {
          subtotal: Math.round(subtotal),
          shipping,
          discountAmount: Math.round(discountAmount),
          total: Math.round(total)
        };
      }
    }),
    {
      name: 'lenskart-cart-storage',
      partialize: (state) => ({ 
        cartItems: state.cartItems,
        appliedCoupon: state.appliedCoupon,
        discountPercent: state.discountPercent
      }),
    }
  )
);
