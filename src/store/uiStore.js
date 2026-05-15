/* ==========================================================
   📦 ENHANCED FILE: uiStore.js
   🔖 DESCRIPTION:
   UI store using Zustand (no persistence).
   Manages global UI state: sidebar visibility/collapse,
   modal visibility and content, and global search query.
   Uses `zustand/devtools` for better debugging in development.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: `searchQuery` state for global search functionality.
   2. ADDED: `setSearchQuery` and `clearSearch` actions.
   3. KEPT: `devtools` middleware, `resetUI`, and all existing actions.
   ========================================================== */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export const useUIStore = create(
  devtools(
    (set) => ({
      // --- STATE ---
      sidebarOpen: false,
      sidebarCollapsed: false,
      modalOpen: false,
      modalContent: null,
      searchQuery: '', // ✅ Added global search query

      // --- SIDEBAR ACTIONS ---
      /**
       * Toggles the sidebar open/closed state.
       */
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      /**
       * Explicitly sets the sidebar open state.
       * @param {boolean} open - The desired state.
       */
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      /**
       * Toggles the sidebar collapsed/expanded state.
       */
      toggleSidebarCollapse: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      // --- MODAL ACTIONS ---
      /**
       * Opens the modal with the provided content.
       * @param {any} content - The content to render in the modal.
       */
      openModal: (content) => set({ modalOpen: true, modalContent: content }),
      
      /**
       * Closes the modal and clears its content.
       */
      closeModal: () => set({ modalOpen: false, modalContent: null }),

      // --- SEARCH ACTIONS ---
      /**
       * Sets the global search query.
       * @param {string} query - The search query string.
       */
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      /**
       * Clears the global search query.
       */
      clearSearch: () => set({ searchQuery: '' }),

      // --- UTILITY ACTION ---
      /**
       * Resets all UI state to its initial values.
       * Useful for testing or logging out.
       */
      resetUI: () => set({
        sidebarOpen: false,
        sidebarCollapsed: false,
        modalOpen: false,
        modalContent: null,
        searchQuery: '',
      }),
    }),
    {
      name: 'UI Store',
      // Only enable devtools in development
      enabled: process.env.NODE_ENV === 'development',
    }
  )
);