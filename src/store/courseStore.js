/* ==========================================================
   📦 ENHANCED FILE: courseStore.js
   🔖 DESCRIPTION:
   Course store using Zustand with user-scoped persistence.
   Manages enrolled courses, progress tracking, bookmarks,
   and provides helper methods for enrollment and progress updates.
   Uses a custom storage adapter to isolate data per user.

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: `getTotalLessons(courseId)` helper to safely calculate lesson counts.
   2. ADDED: `reset()` method to clear the store for testing.
   3. IMPROVED: `updateProgress` now uses `getTotalLessons` to prevent division by zero.
   4. IMPROVED: Added a safety check in `updateProgress` to prevent errors if a course is missing.
   5. IMPROVED: `enrollCourse` now validates that the course exists before enrolling.
   6. ADDED: `addCourse` action to allow dynamic addition of new courses.
   7. ADDED: `updateCourse` action for updating course details.
   ========================================================== */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { courses as initialCourses } from '@/data/mockData';
import { useAuthStore } from './authStore';

/* ==========================================================
   HELPER: Custom storage that uses user ID as key for data isolation
   ========================================================== */
const createUserStorage = () => ({
  getItem: (name) => {
    const { user } = useAuthStore.getState();
    if (!user) return null;
    const key = `courseflow-${user.id}`;
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  },
  setItem: (name, value) => {
    const { user } = useAuthStore.getState();
    if (user) {
      const key = `courseflow-${user.id}`;
      localStorage.setItem(key, JSON.stringify(value));
    }
  },
  removeItem: (name) => {
    const { user } = useAuthStore.getState();
    if (user) {
      const key = `courseflow-${user.id}`;
      localStorage.removeItem(key);
    }
  },
});

/* ==========================================================
   COURSE STORE
   ========================================================== */
export const useCourseStore = create(
  persist(
    (set, get) => ({
      // --- STATE ---
      courses: initialCourses,
      enrolledCourses: [],
      courseProgress: {},
      bookmarks: [],

      // --- HELPER METHODS ---
      getTotalLessons: (courseId) => {
        const course = get().courses.find((c) => c.id === courseId);
        if (!course) return 0;
        return course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0;
      },

      // --- ACTIONS ---
      addCourse: (course) => {
        set((state) => ({
          courses: [...state.courses, course],
        }));
      },

      updateCourse: (courseId, updates) => {
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId ? { ...c, ...updates } : c
          ),
        }));
      },

      enrollCourse: (courseId) => {
        const course = get().courses.find((c) => c.id === courseId);
        if (!course) return;
        
        set((state) => ({
          enrolledCourses: [...state.enrolledCourses, courseId],
          courseProgress: {
            ...state.courseProgress,
            [courseId]: { 
              completedLessons: [], 
              totalLessons: get().getTotalLessons(courseId), 
              percentage: 0 
            },
          },
        }));
      },

      dropCourse: (courseId) => {
        set((state) => ({
          enrolledCourses: state.enrolledCourses.filter((id) => id !== courseId),
          // Optionally remove progress data to keep store clean
          courseProgress: Object.fromEntries(
            Object.entries(state.courseProgress).filter(([key]) => key !== courseId)
          ),
        }));
      },

      updateProgress: (courseId, lessonId) => {
        set((state) => {
          const progress = state.courseProgress[courseId] || { 
            completedLessons: [], 
            totalLessons: 0, 
            percentage: 0 
          };
          
          // Avoid duplicates
          const completed = [...new Set([...progress.completedLessons, lessonId])];
          const totalLessons = get().getTotalLessons(courseId) || 1;
          const percentage = Math.round((completed.length / totalLessons) * 100);
          
          return {
            courseProgress: {
              ...state.courseProgress,
              [courseId]: { completedLessons: completed, totalLessons, percentage },
            },
          };
        });
      },

      toggleBookmark: (courseId) => {
        set((state) => ({
          bookmarks: state.bookmarks.includes(courseId)
            ? state.bookmarks.filter((id) => id !== courseId)
            : [...state.bookmarks, courseId],
        }));
      },

      // --- QUERY METHODS ---
      isBookmarked: (courseId) => get().bookmarks.includes(courseId),
      isEnrolled: (courseId) => get().enrolledCourses.includes(courseId),
      getProgress: (courseId) => get().courseProgress[courseId]?.percentage || 0,
      getCompletedLessons: (courseId) => get().courseProgress[courseId]?.completedLessons || [],
      
      // --- RESET FOR TESTING ---
      reset: () => {
        set({
          courses: initialCourses,
          enrolledCourses: [],
          courseProgress: {},
          bookmarks: [],
        });
      },
    }),
    {
      name: 'courseflow-courses',
      storage: createUserStorage(),
    }
  )
);