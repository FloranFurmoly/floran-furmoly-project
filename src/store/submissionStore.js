/* ==========================================================
   📦 NEW FILE: submissionStore.js
   🔖 DESCRIPTION:
   Submission store using Zustand to manage assignment submissions globally.
   Allows adding, updating, and deleting submissions.
   ========================================================== */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { submissions as initialSubmissions } from '@/data/instructorMockData';

export const useSubmissionStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      submissions: initialSubmissions,

      // --- ACTIONS ---
      /**
       * Adds a new submission to the store.
       */
      addSubmission: (submission) => {
        set((state) => ({
          submissions: [...state.submissions, submission],
        }));
      },

      /**
       * Updates an existing submission.
       */
      updateSubmission: (id, updates) => {
        set((state) => ({
          submissions: state.submissions.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        }));
      },

      /**
       * Deletes a submission by ID.
       */
      deleteSubmission: (id) => {
        set((state) => ({
          submissions: state.submissions.filter((s) => s.id !== id),
        }));
      },

      /**
       * Resets the store to the initial submissions.
       */
      resetSubmissions: () => {
        set({ submissions: initialSubmissions });
      },
    }),
    {
      name: 'courseflow-submissions',
      version: 1,
    }
  )
);