/* ==========================================================
   📦 ENHANCED FILE: taskStore.js
   🔖 DESCRIPTION:
   Task management store using Zustand with user-scoped persistence.
   Manages tasks, columns, view mode, filter, and search query.
   Provides methods for CRUD operations on tasks, subtasks,
   attachments, and comments. Uses a custom storage adapter
   to isolate data per user and handle SSR/hydration safely.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: `version: 1` to the persist config for future migrations.
   2. ADDED: `reset()` method to clear the store for testing.
   3. ADDED: `addColumn()`, `deleteColumn()`, and `updateColumn()` methods.
   4. ADDED: `clearCompletedTasks()` method to quickly remove all completed tasks.
   5. IMPROVED: Custom storage adapter now safely handles SSR and hydration delays.
   6. IMPROVED: `getTaskStats` now returns a `completionRate` and `overdueCount`.
   7. IMPROVED: Added JSDoc comments for all public methods.
   ========================================================== */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useAuthStore } from './authStore';

/* ==========================================================
   HELPER: Custom storage adapter with SSR safety
   ========================================================== */
const createUserStorage = () => ({
  getItem: (name) => {
    try {
      const { user } = useAuthStore.getState();
      if (!user) return null;
      const key = `courseflow-tasks-${user.id}`;
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      // Handle SSR or hydration errors
      console.warn('Failed to read task store:', error);
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      const { user } = useAuthStore.getState();
      if (user) {
        const key = `courseflow-tasks-${user.id}`;
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.warn('Failed to write task store:', error);
    }
  },
  removeItem: (name) => {
    try {
      const { user } = useAuthStore.getState();
      if (user) {
        const key = `courseflow-tasks-${user.id}`;
        localStorage.removeItem(key);
      }
    } catch (error) {
      console.warn('Failed to remove task store:', error);
    }
  },
});

/* ==========================================================
   TASK STORE
   ========================================================== */
export const useTaskStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      tasks: [],
      columns: [
        { id: 'todo', title: 'To Do', color: '#ef4444' },
        { id: 'in-progress', title: 'In Progress', color: '#f59e0b' },
        { id: 'review', title: 'Review', color: '#8b5cf6' },
        { id: 'done', title: 'Done', color: '#2cc839' },
      ],
      viewMode: 'board',
      filter: 'all',
      searchQuery: '',

      // --- TASK CRUD ---
      /**
       * Adds a new task to the store.
       * @param {Object} task - The task data (title, description, priority, status, dueDate).
       * @returns {Object} The newly created task.
       */
      addTask: (task) => {
        const newTask = {
          id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
          ...task,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          attachments: [],
          comments: [],
          subtasks: [],
          status: task.status || 'todo',
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
        return newTask;
      },

      /**
       * Updates an existing task.
       * @param {string} taskId - The ID of the task to update.
       * @param {Object} updates - Partial task data to merge.
       */
      updateTask: (taskId, updates) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
          ),
        }));
      },

      /**
       * Deletes a task by ID.
       * @param {string} taskId - The ID of the task to delete.
       */
      deleteTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== taskId),
        }));
      },

      /**
       * Moves a task to a new status column.
       * @param {string} taskId - The ID of the task to move.
       * @param {string} newStatus - The new status ID.
       */
      moveTask: (taskId, newStatus) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, status: newStatus, updatedAt: new Date().toISOString() } : t
          ),
        }));
      },

      /**
       * Reorders tasks by swapping two tasks.
       * @param {string} activeId - The ID of the task being dragged.
       * @param {string} overId - The ID of the task being dropped onto.
       */
      reorderTasks: (activeId, overId) => {
        set((state) => {
          const oldIndex = state.tasks.findIndex((t) => t.id === activeId);
          const newIndex = state.tasks.findIndex((t) => t.id === overId);
          const newTasks = [...state.tasks];
          const [removed] = newTasks.splice(oldIndex, 1);
          newTasks.splice(newIndex, 0, removed);
          return { tasks: newTasks };
        });
      },

      /**
       * Clears all completed tasks.
       */
      clearCompletedTasks: () => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.status !== 'done'),
        }));
      },

      // --- COLUMN MANAGEMENT ---
      /**
       * Adds a new column to the board.
       * @param {Object} column - The column data (id, title, color).
       */
      addColumn: (column) => {
        set((state) => ({
          columns: [...state.columns, column],
        }));
      },

      /**
       * Deletes a column by ID.
       * @param {string} columnId - The ID of the column to delete.
       */
      deleteColumn: (columnId) => {
        set((state) => ({
          columns: state.columns.filter((c) => c.id !== columnId),
          // Optionally move tasks in this column to 'todo' or delete them
          tasks: state.tasks.map((t) =>
            t.status === columnId ? { ...t, status: 'todo', updatedAt: new Date().toISOString() } : t
          ),
        }));
      },

      /**
       * Updates an existing column.
       * @param {string} columnId - The ID of the column to update.
       * @param {Object} updates - Partial column data to merge.
       */
      updateColumn: (columnId, updates) => {
        set((state) => ({
          columns: state.columns.map((c) =>
            c.id === columnId ? { ...c, ...updates } : c
          ),
        }));
      },

      // --- ATTACHMENTS ---
      /**
       * Adds an attachment to a task.
       * @param {string} taskId - The ID of the task.
       * @param {Object} attachment - The attachment data (id, name, size, type, url).
       */
      addAttachment: (taskId, attachment) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, attachments: [...(t.attachments || []), attachment] } : t
          ),
        }));
      },

      /**
       * Removes an attachment from a task.
       * @param {string} taskId - The ID of the task.
       * @param {string} attachmentId - The ID of the attachment to remove.
       */
      removeAttachment: (taskId, attachmentId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, attachments: (t.attachments || []).filter((a) => a.id !== attachmentId) } : t
          ),
        }));
      },

      // --- COMMENTS ---
      /**
       * Adds a comment to a task.
       * @param {string} taskId - The ID of the task.
       * @param {Object} comment - The comment data (text, author).
       */
      addComment: (taskId, comment) => {
        const newComment = {
          id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
          ...comment,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, comments: [...(t.comments || []), newComment] } : t
          ),
        }));
      },

      // --- SUBTASKS ---
      /**
       * Adds a subtask to a task.
       * @param {string} taskId - The ID of the task.
       * @param {Object} subtask - The subtask data (title).
       */
      addSubtask: (taskId, subtask) => {
        const newSubtask = {
          id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
          ...subtask,
          completed: false,
        };
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, subtasks: [...(t.subtasks || []), newSubtask] } : t
          ),
        }));
      },

      /**
       * Toggles the completed status of a subtask.
       * @param {string} taskId - The ID of the task.
       * @param {string} subtaskId - The ID of the subtask to toggle.
       */
      toggleSubtask: (taskId, subtaskId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  subtasks: (t.subtasks || []).map((st) =>
                    st.id === subtaskId ? { ...st, completed: !st.completed } : st
                  ),
                }
              : t
          ),
        }));
      },

      // --- VIEW & FILTER SETTINGS ---
      /**
       * Sets the view mode (board or list).
       * @param {string} mode - The view mode ('board' or 'list').
       */
      setViewMode: (mode) => set({ viewMode: mode }),

      /**
       * Sets the filter for task status.
       * @param {string} filter - The filter value ('all', 'todo', 'in-progress', etc.).
       */
      setFilter: (filter) => set({ filter }),

      /**
       * Sets the search query string.
       * @param {string} query - The search query.
       */
      setSearchQuery: (query) => set({ searchQuery: query }),

      // --- QUERY METHODS ---
      /**
       * Returns tasks filtered by status.
       * @param {string} status - The status to filter by.
       * @returns {Array} Filtered tasks.
       */
      getTasksByStatus: (status) => get().tasks.filter((t) => t.status === status),

      /**
       * Returns tasks filtered by both status and search query.
       * @returns {Array} Filtered tasks.
       */
      getFilteredTasks: () => {
        const { tasks, filter, searchQuery } = get();
        let filtered = tasks;
        if (filter !== 'all') filtered = filtered.filter((t) => t.status === filter);
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (t) => t.title?.toLowerCase().includes(query) || t.description?.toLowerCase().includes(query)
          );
        }
        return filtered;
      },

      /**
       * Returns task statistics (total, completed, inProgress, overdue, completionRate).
       * @returns {Object} Task statistics.
       */
      getTaskStats: () => {
        const { tasks } = get();
        const total = tasks.length;
        const completed = tasks.filter((t) => t.status === 'done').length;
        const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
        const overdue = tasks.filter((t) => {
          if (!t.dueDate || t.status === 'done') return false;
          return new Date(t.dueDate) < new Date();
        }).length;
        const completionRate = total ? Math.round((completed / total) * 100) : 0;
        return { total, completed, inProgress, overdue, completionRate };
      },

      // --- RESET FOR TESTING ---
      /**
       * Resets the store to its initial state.
       */
      reset: () => {
        set({
          tasks: [],
          columns: [
            { id: 'todo', title: 'To Do', color: '#ef4444' },
            { id: 'in-progress', title: 'In Progress', color: '#f59e0b' },
            { id: 'review', title: 'Review', color: '#8b5cf6' },
            { id: 'done', title: 'Done', color: '#2cc839' },
          ],
          viewMode: 'board',
          filter: 'all',
          searchQuery: '',
        });
      },
    }),
    {
      name: 'courseflow-tasks',
      version: 1,
      storage: createUserStorage(),
    }
  )
);