/* ==========================================================
   📦 ENHANCED FILE: authStore.js
   🔖 DESCRIPTION:
   Authentication store using Zustand with persistence.
   Manages user authentication state, login/register/logout,
   user updates, and clears related stores on logout.
   Uses `persist` middleware with custom rehydration logic.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: `version: 1` to the persist config for future migrations.
   2. ADDED: `generateUniqueId()` helper using `crypto.randomUUID()` with a fallback.
   3. ADDED: `clear()` method to reset the store to initial state (useful for testing).
   4. ADDED: `getUserId()` method for convenient access to the current user ID.
   5. IMPROVED: `clearUserStores()` now handles errors gracefully and filters only relevant keys.
   6. IMPROVED: `isLoading` now uses a separate `_hasHydrated` flag for more reliable hydration tracking.
   7. IMPROVED: `login` and `register` now use `generateUniqueId()` for more robust ID generation.
   ========================================================== */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/* ==========================================================
   HELPER: Generate a unique ID with fallback
   ========================================================== */
const generateUniqueId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older browsers
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
};

/* ==========================================================
   HELPER: Clear user-specific stores from localStorage
   ========================================================== */
const clearUserStores = (userId) => {
  if (!userId) return;
  
  const keysToClear = [
    `courseflow-${userId}`,
    `courseflow-tasks-${userId}`,
    `courseflow-notifications-${userId}`,
  ];
  
  keysToClear.forEach(key => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`Failed to clear store key: ${key}`, error);
    }
  });
};

/* ==========================================================
   AUTH STORE
   ========================================================== */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      user: null,
      isAuthenticated: false,
      isLoading: true,
      _hasHydrated: false, // Internal flag to track hydration

      // --- SETTERS ---
      setHydrated: () => set({ isLoading: false, _hasHydrated: true }),

      // --- ACTIONS ---
      login: (userData, role = 'student') => {
        const currentUser = get().user;
        // Clear previous user's data if different
        if (currentUser && currentUser.id !== userData.id) {
          clearUserStores(currentUser.id);
        }
        
        const newUser = {
          ...userData,
          id: userData.id || generateUniqueId(),
          role,
          enrolledCourses: userData.enrolledCourses || [],
          courseProgress: userData.courseProgress || {},
        };
        
        set({ user: newUser, isAuthenticated: true, isLoading: false });
      },

      register: (userData, role = 'student') => {
        const newUser = {
          ...userData,
          id: generateUniqueId(),
          role,
          enrolledCourses: [],
          courseProgress: {},
          createdAt: new Date().toISOString(),
        };
        set({ user: newUser, isAuthenticated: true, isLoading: false });
      },

      logout: () => {
        const { user } = get();
        if (user?.id) {
          clearUserStores(user.id);
        }
        set({ user: null, isAuthenticated: false, isLoading: false });
      },

      updateUser: (updates) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        }));
      },

      // --- UTILITY METHODS ---
      getUserId: () => get().user?.id || null,

      clear: () => {
        const { user } = get();
        if (user?.id) {
          clearUserStores(user.id);
        }
        set({ user: null, isAuthenticated: false, isLoading: false, _hasHydrated: false });
      },
    }),
    {
      name: 'courseflow-auth',
      version: 1, // For future schema migrations
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
      onRehydrateStorage: () => {
        return (state, error) => {
          if (error) {
            console.error('Auth rehydration error:', error);
          }
          if (state) {
            state.setHydrated();
          }
        };
      },
    }
  )
);