import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      // 1. Initial State
      token: null,
      username: null,
      roles: [],

      // 2. Actions
      login: (token, username, roles) => {
        // Ensure roles is always an array for safe .includes() checks later
        const safeRoles = Array.isArray(roles) ? roles : [];
        
        set({ 
          token, 
          username, 
          roles: safeRoles 
        });
      },

      logout: () => {
        // Clear all auth-related state
        set({ 
          token: null, 
          username: null, 
          roles: [] 
        });
      },

      // 3. Computed Helpers
      // Note: In your Navbar, you are using these to check state reactively
      getIsLoggedIn: () => !!get().token,
      
      
      getIsAdmin: () => {
        const currentRoles = get().roles;
        // Checks for both standard formats used in Spring Security
        return Array.isArray(currentRoles) && currentRoles.some(role => 
          role === 'ADMIN' || role === 'ROLE_ADMIN'
        );
      }
    }),
    {
      name: 'shopmatrix-auth', // Unique key for localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);