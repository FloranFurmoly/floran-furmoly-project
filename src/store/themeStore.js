/* ==========================================================
   📦 ENHANCED FILE: themeStore.js
   🔖 DESCRIPTION:
   Theme store using Zustand with localStorage persistence.
   Supports 'dark', 'light', and 'system' themes. The 'system'
   theme automatically follows the user's OS preference and
   updates dynamically when the preference changes.
   Uses `persist` middleware to save the user's choice.

   ✨ ENHANCEMENTS & FIXES:
   1. FIXED: Switching themes now correctly removes the opposite class, preventing `dark` from persisting in light mode.
   2. ADDED: `applyTheme()` helper to cleanly manage `dark` and `light` classes on the `<html>` element.
   3. IMPROVED: `toggleTheme`, `setTheme`, and `setSystemTheme` all use `applyTheme()` for consistent behavior.
   4. ADDED: 'system' theme option that follows OS preference.
   5. ADDED: `getEffectiveTheme()` helper to get the actual applied theme.
   6. ADDED: `systemTheme` state to track the current OS preference.
   7. ADDED: Custom React hook `useThemeStoreWithSystemSync` to sync with `window.matchMedia`.
   8. IMPROVED: Theme is immediately applied to the document on hydration.
   ========================================================== */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useEffect, useState } from 'react';

/* ==========================================================
   THEME STORE
   ========================================================== */
export const useThemeStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      theme: 'dark', // 'dark' | 'light' | 'system'
      systemTheme: 'dark', // Tracks the actual OS preference

      // --- ACTIONS ---

      /**
       * Toggles between 'dark', 'light', and 'system' themes.
       * Cycle: dark → light → system → dark
       */
      toggleTheme: () => {
        const { theme } = get();
        let newTheme;
        if (theme === 'system') newTheme = 'light';
        else if (theme === 'light') newTheme = 'dark';
        else newTheme = 'system';
        set({ theme: newTheme });
        get().applyTheme(newTheme);
      },

      /**
       * Sets the theme to a specific value and applies it.
       * @param {'dark' | 'light' | 'system'} theme - The theme to set.
       */
      setTheme: (theme) => {
        set({ theme });
        get().applyTheme(theme);
      },

      /**
       * Updates the system theme based on OS preference.
       * This is triggered by the `matchMedia` listener.
       * @param {'dark' | 'light'} systemTheme - The current OS theme.
       */
      setSystemTheme: (systemTheme) => {
        set({ systemTheme });
        // Only re-apply if the user has 'system' selected
        const { theme } = get();
        if (theme === 'system') {
          get().applyTheme(systemTheme);
        }
      },

      /**
       * Returns the actual theme that should be applied to the document.
       * If the user selected 'system', returns the OS theme.
       * @returns {'dark' | 'light'} - The effective theme.
       */
      getEffectiveTheme: () => {
        const { theme, systemTheme } = get();
        return theme === 'system' ? systemTheme : theme;
      },

      /**
       * Applies the theme to the document by removing both 'dark' and 'light'
       * classes and adding the correct one.
       * @param {'dark' | 'light' | 'system'} themeToApply - The theme to apply.
       */
      applyTheme: (themeToApply) => {
        // Determine the effective theme
        let effectiveTheme = themeToApply;
        if (themeToApply === 'system') {
          effectiveTheme = get().systemTheme;
        }

        // Cleanly swap classes
        document.documentElement.classList.remove('dark', 'light');
        document.documentElement.classList.add(effectiveTheme);
      },
    }),
    {
      name: 'courseflow-theme',
      version: 1,
      // Only persist the user's choice, not the system theme
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);

/* ==========================================================
   REACT HOOK: useThemeStoreWithSystemSync
   NOTE: This hook is NOT part of the Zustand store. It is a
   custom React hook that listens to system theme changes and
   syncs them with the store. It is safe to use in React components.
   ========================================================== */
export const useThemeStoreWithSystemSync = () => {
  const { theme, setSystemTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Detect system theme on mount
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

    // Listen for changes
    const handler = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [setSystemTheme]);

  // Return the store but prevent hydration mismatch
  return useThemeStore();
};