/* ==========================================================
   📦 NEW FILE: studentStore.js
   🔖 DESCRIPTION:
   Student store using Zustand to manage student data globally.
   Allows adding, updating, and deleting students.
   ========================================================== */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { students as initialStudents } from '@/data/instructorMockData';

export const useStudentStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      students: initialStudents,

      // --- ACTIONS ---
      /**
       * Adds a new student to the store.
       */
      addStudent: (student) => {
        set((state) => ({
          students: [...state.students, student],
        }));
      },

      /**
       * Updates an existing student.
       */
      updateStudent: (id, updates) => {
        set((state) => ({
          students: state.students.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        }));
      },

      /**
       * Deletes a student by ID.
       */
      deleteStudent: (id) => {
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        }));
      },

      /**
       * Resets the store to the initial students.
       */
      resetStudents: () => {
        set({ students: initialStudents });
      },
    }),
    {
      name: 'courseflow-students',
      version: 1,
    }
  )
);