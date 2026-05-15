/* ==========================================================
   📦 ENHANCED FILE: notificationStore.js
   🔖 DESCRIPTION:
   Notification store using Zustand with user-scoped persistence.
   Manages user notifications, read/unread states, and provides
   methods for adding, marking, updating, and deleting notifications.
   Uses a custom storage adapter to isolate data per user.

   ✨ ENHANCEMENTS & FIXES:
   1. FIXED: `markAsRead` now only decreases `unreadCount` if the notification was unread.
   2. ADDED: `markAsUnread` method to mark a notification as unread.
   3. ADDED: `updateNotification` method to edit an existing notification.
   4. ADDED: `getUnreadCount` selector for direct access to the unread count.
   5. ADDED: `version: 1` to the persist config for future migrations.
   6. IMPROVED: The custom storage adapter now safely handles cases where `useAuthStore` is not available.
   7. IMPROVED: Added JSDoc comments for better developer experience.
   ========================================================== */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useAuthStore } from './authStore';

/* ==========================================================
   HELPER: Custom storage that uses user ID as key for data isolation
   ========================================================== */
const createUserStorage = () => ({
  getItem: (name) => {
    try {
      const { user } = useAuthStore.getState();
      if (!user) return null;
      const key = `courseflow-notifications-${user.id}`;
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.warn('Failed to read notification store:', error);
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      const { user } = useAuthStore.getState();
      if (user) {
        const key = `courseflow-notifications-${user.id}`;
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.warn('Failed to write notification store:', error);
    }
  },
  removeItem: (name) => {
    try {
      const { user } = useAuthStore.getState();
      if (user) {
        const key = `courseflow-notifications-${user.id}`;
        localStorage.removeItem(key);
      }
    } catch (error) {
      console.warn('Failed to remove notification store:', error);
    }
  },
});

/* ==========================================================
   NOTIFICATION STORE
   ========================================================== */
export const useNotificationStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      notifications: [],
      unreadCount: 0,

      // --- ACTIONS ---
      /**
       * Adds a new notification to the beginning of the list.
       * @param {Object} notification - The notification data (title, message, type).
       */
      addNotification: (notification) => {
        const newNotif = {
          id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
          ...notification,
          read: false,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          notifications: [newNotif, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }));
      },

      /**
       * Marks a single notification as read.
       * @param {string} id - The ID of the notification to mark.
       */
      markAsRead: (id) => {
        set((state) => {
          const notification = state.notifications.find((n) => n.id === id);
          const wasUnread = notification && !notification.read;
          return {
            notifications: state.notifications.map((n) =>
              n.id === id ? { ...n, read: true } : n
            ),
            unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
          };
        });
      },

      /**
       * Marks a single notification as unread.
       * @param {string} id - The ID of the notification to mark.
       */
      markAsUnread: (id) => {
        set((state) => {
          const notification = state.notifications.find((n) => n.id === id);
          const wasRead = notification && notification.read;
          return {
            notifications: state.notifications.map((n) =>
              n.id === id ? { ...n, read: false } : n
            ),
            unreadCount: wasRead ? state.unreadCount + 1 : state.unreadCount,
          };
        });
      },

      /**
       * Marks all notifications as read.
       */
      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
          unreadCount: 0,
        }));
      },

      /**
       * Updates an existing notification.
       * @param {string} id - The ID of the notification to update.
       * @param {Object} updates - Partial notification object to merge.
       */
      updateNotification: (id, updates) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, ...updates } : n
          ),
        }));
      },

      /**
       * Deletes a single notification.
       * @param {string} id - The ID of the notification to delete.
       */
      deleteNotification: (id) => {
        set((state) => {
          const notification = state.notifications.find((n) => n.id === id);
          const wasUnread = notification && !notification.read;
          return {
            notifications: state.notifications.filter((n) => n.id !== id),
            unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
          };
        });
      },

      /**
       * Clears all notifications.
       */
      clearAll: () => {
        set({ notifications: [], unreadCount: 0 });
      },

      // --- SELECTORS ---
      /**
       * Returns the number of unread notifications.
       */
      getUnreadCount: () => get().unreadCount,
    }),
    {
      name: 'courseflow-notifications',
      version: 1,
      storage: createUserStorage(),
    }
  )
);