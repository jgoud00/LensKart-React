import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      loading: false,
      error: null,
      usersDB: [], // Mock database

      login: async (email, password) => {
        set({ loading: true, error: null });
        
        // Simulate network latency
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const { usersDB } = get();
        const foundUser = usersDB.find(u => u.email === email && u.password === password);
        
        if (foundUser) {
          const userData = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
          set({ user: userData, isLoggedIn: true, loading: false });
          return { success: true };
        } else {
          set({ error: 'Invalid email or password', loading: false });
          return { success: false, error: 'Invalid email or password' };
        }
      },

      register: async (name, email, password) => {
        set({ loading: true, error: null });
        
        // Simulate network latency
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const { usersDB } = get();
        if (usersDB.some(u => u.email === email)) {
          set({ error: 'Email already in use', loading: false });
          return { success: false, error: 'Email already in use' };
        }
        
        const newUser = {
          id: Date.now().toString(),
          name,
          email,
          password // In a real app, never store plain text passwords
        };
        
        set({ 
          usersDB: [...usersDB, newUser],
          user: { id: newUser.id, name: newUser.name, email: newUser.email },
          isLoggedIn: true,
          loading: false
        });
        
        return { success: true };
      },

      logout: () => {
        set({ user: null, isLoggedIn: false });
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'lenskart-auth-storage',
      // We persist usersDB so registration persists across reloads for mock purposes
    }
  )
);
