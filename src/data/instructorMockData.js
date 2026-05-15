/* ==========================================================
   📦 UPDATED FILE: instructorMockData.js
   🔖 DESCRIPTION:
   Mock data for instructor courses, students, and assignments.
   Used for the Instructor Dashboard, Manage Courses, and Grade Assignments pages.
   All IDs are consistent across references.
   
   🧩 DATA STRUCTURES:
   - instructorCourses: Array of courses taught by the instructor
   - students: Array of enrolled students with progress and attendance
   - submissions: Array of assignment submissions with grades and feedback
   
   ✨ ENHANCEMENTS:
   1. Added consistent ID references across all data.
   2. Added 'totalLessons' and 'completedLessons' to instructorCourses for progress calculation.
   3. Added 'submittedAt' timestamps in ISO format.
   4. Added 'courseTitle' to submissions for easier display.
   5. Added 'isActive' flag to students (true by default).
   6. Added 'lastActive' date to students for better analytics.
   7. ✅ FIXED: Submissions now correctly reference the updated student names and IDs.
   ========================================================== */

// Mock courses taught by the instructor
export const instructorCourses = [
  {
    id: 'ic1',
    title: 'Full-Stack Web Development Masterclass',
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
    students: 45,
    progress: 78,
    totalLessons: 24,
    completedLessons: 18,
    materials: [
      { id: 'mat1', title: 'Syllabus.pdf', type: 'pdf', size: '2.4 MB', uploadedAt: '2024-01-10' },
      { id: 'mat2', title: 'Week1 Slides.pptx', type: 'ppt', size: '5.1 MB', uploadedAt: '2024-01-15' },
      { id: 'mat3', title: 'Project Setup Guide.md', type: 'md', size: '0.8 MB', uploadedAt: '2024-01-20' },
    ],
    assignments: [
      { id: 'as1', title: 'React Todo App', dueDate: '2024-03-20', submissions: 38, graded: 30 },
      { id: 'as2', title: 'Node.js API Project', dueDate: '2024-03-28', submissions: 42, graded: 25 },
    ],
  },
  {
    id: 'ic2',
    title: 'Advanced React Patterns',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    students: 28,
    progress: 65,
    totalLessons: 15,
    completedLessons: 9,
    materials: [],
    assignments: [
      { id: 'as3', title: 'Custom Hooks', dueDate: '2024-03-25', submissions: 25, graded: 20 },
    ],
  },
];

// Mock students with progress
export const students = [
  {
    id: 's1',
    name: 'Floran Furmoly',
    email: 'floranfurmoly@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    enrolledCourses: ['ic1', 'ic2'],
    progress: { ic1: 85, ic2: 60 },
    attendance: 92,
    isActive: true,
    lastActive: '2024-03-15',
  },
  {
    id: 's2',
    name: 'Shafiqa',
    email: 'shafiqa@example.com', // ✅ Updated email to match the name
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    enrolledCourses: ['ic1'],
    progress: { ic1: 45 },
    attendance: 78,
    isActive: true,
    lastActive: '2024-03-10',
  },
  {
    id: 's3',
    name: 'Sayeda',
    email: 'sayeda@example.com', // ✅ Updated email to match the name
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    enrolledCourses: ['ic1', 'ic2'],
    progress: { ic1: 92, ic2: 88 },
    attendance: 98,
    isActive: true,
    lastActive: '2024-03-18',
  },
  {
    id: 's4',
    name: 'Hasina',
    email: 'hasina@example.com', // ✅ Updated email to match the name
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    enrolledCourses: ['ic1'],
    progress: { ic1: 30 },
    attendance: 65,
    isActive: false,
    lastActive: '2024-02-28',
  },
];

// Mock assignment submissions (Now correctly referencing the updated students)
export const submissions = [
  {
    id: 'sub1',
    assignmentId: 'as1',
    courseId: 'ic1',
    courseTitle: 'Full-Stack Web Development Masterclass',
    studentId: 's1',
    studentName: 'Floran Furmoly', // ✅ Updated
    submittedAt: '2024-03-18T10:30:00Z',
    grade: null,
    feedback: '',
    files: [{ name: 'todo-app.zip', url: '#' }],
  },
  {
    id: 'sub2',
    assignmentId: 'as1',
    courseId: 'ic1',
    courseTitle: 'Full-Stack Web Development Masterclass',
    studentId: 's2',
    studentName: 'Shafiqa', // ✅ Updated
    submittedAt: '2024-03-19T14:15:00Z',
    grade: 85,
    feedback: 'Good work, but missing tests. Please add unit tests for the Todo component.',
    files: [{ name: 'todo-bob.zip', url: '#' }],
  },
  {
    id: 'sub3',
    assignmentId: 'as2',
    courseId: 'ic1',
    courseTitle: 'Full-Stack Web Development Masterclass',
    studentId: 's1',
    studentName: 'Floran Furmoly', // ✅ Updated
    submittedAt: '2024-03-26T09:45:00Z',
    grade: null,
    feedback: '',
    files: [{ name: 'api-project.zip', url: '#' }],
  },
  {
    id: 'sub4',
    assignmentId: 'as2',
    courseId: 'ic1',
    courseTitle: 'Full-Stack Web Development Masterclass',
    studentId: 's3',
    studentName: 'Sayeda', // ✅ Updated
    submittedAt: '2024-03-27T16:20:00Z',
    grade: 92,
    feedback: 'Excellent API design! Clean code and well-documented endpoints.',
    files: [{ name: 'carol-api.zip', url: '#' }],
  },
];