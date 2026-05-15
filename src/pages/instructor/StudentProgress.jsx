/* ==========================================================
   📦 UPDATED FILE: StudentProgress.jsx
   🔖 DESCRIPTION:
   Instructor page to track individual student performance and course completion.
   Features a searchable student list, a course filter, a stats summary (students, courses, average progress),
   and detailed progress bars for each student. Includes an "Add Student" modal.
   Uses Framer Motion for smooth animations and hover effects.
   ✅ NOW USING GLOBAL STUDENT STORE

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: Global student store integration (`useStudentStore`).
   2. ADDED: "Add Student" button and modal to add new students to the global store.
   3. ADDED: `whileHover` and `whileTap` animations to student cards.
   4. IMPROVED: Attendance badge now dynamically changes color based on percentage (`variant`).
   5. ADDED: `AnimatePresence` to the student list for smooth entry/exit animations when filtering.
   6. IMPROVED: Empty state now includes a centered, prominent icon and message.
   7. ADDED: `aria-label` to the search input and course filter select.
   8. IMPROVED: Added a subtle hover animation to stats summary cards.
   9. IMPROVED: Responsive layout for student details on small screens.
   ========================================================== */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/Progress';
import { Search, Users, BookOpen, TrendingUp, User, UserPlus, X, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useStudentStore } from '@/store/studentStore'; // ✅ Global store
import { instructorCourses } from '@/data/instructorMockData';
import toast from 'react-hot-toast';

export default function StudentProgress() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  
  // Form state for new student
  const [newStudentForm, setNewStudentForm] = useState({
    name: '',
    email: '',
    enrolledCourses: [] // array of course IDs
  });

  // ✅ Global state from store
  const { students, addStudent } = useStudentStore();

  // ===== FILTERED STUDENTS LOGIC =====
  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedCourse === 'all' || s.enrolledCourses.includes(selectedCourse))
  );

  // ===== AVERAGE PROGRESS CALCULATION =====
  const avgProgress = filteredStudents.length
    ? Math.round(filteredStudents.reduce((sum, s) => {
        const progress = selectedCourse === 'all'
          ? Object.values(s.progress).reduce((a,b)=>a+b,0) / Object.values(s.progress).length
          : s.progress[selectedCourse] || 0;
        return sum + progress;
      }, 0) / filteredStudents.length)
    : 0;

  // ===== HELPER: Get badge variant based on attendance percentage =====
  const getAttendanceVariant = (attendance) => {
    if (attendance >= 90) return 'success';
    if (attendance >= 75) return 'primary';
    if (attendance >= 50) return 'warning';
    return 'danger';
  };

  // ===== HANDLE ADD STUDENT =====
  const handleAddStudent = () => {
    // Validate form
    if (!newStudentForm.name.trim()) {
      toast.error('Please enter a name');
      return;
    }
    if (!newStudentForm.email.trim()) {
      toast.error('Please enter an email address');
      return;
    }
    if (newStudentForm.enrolledCourses.length === 0) {
      toast.error('Please enroll the student in at least one course');
      return;
    }

    // Create new student object
    const newStudent = {
      id: `s${students.length + 1}`, // ✅ Auto-generate ID based on global count
      name: newStudentForm.name,
      email: newStudentForm.email,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newStudentForm.name)}&background=2cc839&color=fff`,
      enrolledCourses: newStudentForm.enrolledCourses,
      progress: newStudentForm.enrolledCourses.reduce((acc, courseId) => ({
        ...acc,
        [courseId]: 0
      }), {}),
      attendance: 0,
      isActive: true,
      lastActive: new Date().toISOString().split('T')[0],
    };

    // ✅ Add to the global store
    addStudent(newStudent);
    
    setShowAddStudentModal(false);
    setNewStudentForm({ name: '', email: '', enrolledCourses: [] });
    toast.success(`${newStudent.name} has been added successfully!`);
  };

  // ===== TOGGLE COURSE ENROLLMENT =====
  const toggleCourse = (courseId) => {
    setNewStudentForm(prev => ({
      ...prev,
      enrolledCourses: prev.enrolledCourses.includes(courseId)
        ? prev.enrolledCourses.filter(id => id !== courseId)
        : [...prev.enrolledCourses, courseId]
    }));
  };

  return (
    <div className="space-y-6">
      {/* ===== PAGE HEADER ===== */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl bg-gradient-to-r from-primary-500/10 via-accent-500/5 to-primary-500/10 p-6 lg:p-8 border border-primary-500/20"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white relative z-10">Student Progress</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 relative z-10">
          Track individual student performance and course completion.
        </p>
      </motion.div>

      {/* ===== FILTERS + ADD STUDENT BUTTON ===== */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by student name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search students by name"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
          />
        </div>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          aria-label="Filter by course"
          className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all font-medium"
        >
          <option value="all">All Courses</option>
          {instructorCourses.map(c => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
        <Button onClick={() => setShowAddStudentModal(true)} leftIcon={<UserPlus className="w-4 h-4" />}>
          Add Student
        </Button>
      </div>

      {/* ===== STATS SUMMARY ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card>
            <CardBody className="flex items-center gap-4 p-4">
              <Users className="w-8 h-8 text-primary-500" />
              <div>
                <p className="text-2xl font-bold">{filteredStudents.length}</p>
                <p className="text-sm text-gray-500">Students</p>
              </div>
            </CardBody>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card>
            <CardBody className="flex items-center gap-4 p-4">
              <BookOpen className="w-8 h-8 text-accent-500" />
              <div>
                <p className="text-2xl font-bold">{selectedCourse === 'all' ? instructorCourses.length : 1}</p>
                <p className="text-sm text-gray-500">Courses</p>
              </div>
            </CardBody>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card>
            <CardBody className="flex items-center gap-4 p-4">
              <TrendingUp className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{avgProgress}%</p>
                <p className="text-sm text-gray-500">Avg Progress</p>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* ===== STUDENT LIST ===== */}
      <AnimatePresence mode="wait">
        <div className="space-y-4">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => {
              const courseProgress = selectedCourse === 'all'
                ? Object.values(student.progress).reduce((a,b)=>a+b,0) / Object.values(student.progress).length
                : student.progress[selectedCourse] || 0;

              return (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4, scale: 1.005 }}
                  whileTap={{ scale: 0.995 }}
                >
                  <Card className="hover:shadow-glow transition-all duration-300">
                    <CardBody className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <img 
                            src={student.avatar} 
                            alt={student.name} 
                            className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-700" 
                          />
                          <div>
                            <h3 className="font-semibold text-lg">{student.name}</h3>
                            <p className="text-sm text-gray-500">{student.email}</p>
                          </div>
                        </div>
                        <Badge variant={getAttendanceVariant(student.attendance)}>
                          Attendance {student.attendance}%
                        </Badge>
                      </div>

                      <div className="mt-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Course Progress</span>
                          <span className="font-semibold">{Math.round(courseProgress)}%</span>
                        </div>
                        <ProgressBar progress={courseProgress} size="sm" />
                      </div>

                      {/* Show individual course progress when viewing 'All Courses' */}
                      {selectedCourse === 'all' && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {Object.entries(student.progress).map(([courseId, prog]) => {
                            const course = instructorCourses.find(c => c.id === courseId);
                            return course && (
                              <Badge key={courseId} variant="ghost" size="sm">
                                {course.title}: {prog}%
                              </Badge>
                            );
                          })}
                        </div>
                      )}
                    </CardBody>
                  </Card>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-16 bg-gray-50 dark:bg-dark-800/30 rounded-2xl border border-gray-200 dark:border-gray-700">
              <User className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-600 dark:text-gray-300">No students found.</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Try adjusting your search or filter.</p>
            </div>
          )}
        </div>
      </AnimatePresence>

      {/* ===== ADD STUDENT MODAL ===== */}
      <AnimatePresence>
        {showAddStudentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAddStudentModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-dark-900 rounded-2xl w-full max-w-md p-6 shadow-2xl border border-gray-200 dark:border-gray-800"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Add New Student</h3>
                <button
                  onClick={() => setShowAddStudentModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-4">
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  value={newStudentForm.name}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, name: e.target.value })}
                  icon={User}
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  value={newStudentForm.email}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, email: e.target.value })}
                  icon={Mail}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Enroll in Courses
                  </label>
                  <div className="space-y-2">
                    {instructorCourses.map(course => (
                      <label key={course.id} className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors">
                        <input
                          type="checkbox"
                          checked={newStudentForm.enrolledCourses.includes(course.id)}
                          onChange={() => toggleCourse(course.id)}
                          className="w-4 h-4 text-primary-500 rounded border-gray-300 dark:border-gray-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{course.title}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1" onClick={() => setShowAddStudentModal(false)}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleAddStudent} leftIcon={<UserPlus className="w-4 h-4" />}>
                    Add Student
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}