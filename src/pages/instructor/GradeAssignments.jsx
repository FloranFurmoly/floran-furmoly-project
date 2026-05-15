/* ==========================================================
   📦 UPDATED FILE: GradeAssignments.jsx
   🔖 DESCRIPTION:
   Instructor page to review student assignments, provide grades and feedback.
   Features a searchable and filterable list of submissions and a dedicated
   grading modal with an auto-focus input and loading states.
   ✅ NOW USING GLOBAL STUDENT STORE

   ✨ ENHANCEMENTS & FIXES:
   1. ADDED: Global student store integration (`useStudentStore`).
   2. ADDED: Dynamically generates submissions for newly added students.
   3. CLEANUP: Removed unused imports (`instructorCourses`, `Eye`, `XCircle`, `CheckCircle`).
   4. CONSISTENCY: Replaced standard HTML inputs in the modal with `<Input>` and `<Textarea>` components.
   5. UX IMPROVEMENT: Added a loading state (`isSubmitting`) to the "Submit Grade" button.
   6. ACCESSIBILITY: Added `autoFocus` to the grade input when the modal opens.
   ========================================================== */

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { useStudentStore } from '@/store/studentStore'; // ✅ Global store
import { submissions as initialSubmissions, instructorCourses } from '@/data/instructorMockData';
import { Search, Download } from 'lucide-react';
import toast from 'react-hot-toast';

export default function GradeAssignments() {
  const { students } = useStudentStore(); // ✅ Get all students
  const [submissionsList, setSubmissionsList] = useState(initialSubmissions);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [gradeValue, setGradeValue] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all, pending, graded
  const [isSubmitting, setIsSubmitting] = useState(false);
  const gradeInputRef = useRef(null);

  // ===== Generate submissions for new students =====
  useEffect(() => {
    const allStudents = students;
    const existingStudentIds = new Set(submissionsList.map(sub => sub.studentId));
    
    // Find students who don't have submissions yet
    const newStudents = allStudents.filter(s => !existingStudentIds.has(s.id));
    
    if (newStudents.length > 0) {
      // Create default submissions for new students
      const newSubmissions = newStudents.flatMap(student => {
        // For each course the student is enrolled in, create a submission
        return student.enrolledCourses.map(courseId => {
          const course = instructorCourses.find(c => c.id === courseId);
          return {
            id: `sub-${Date.now()}-${Math.random()}`,
            assignmentId: course?.assignments[0]?.id || 'default-assignment',
            studentId: student.id,
            studentName: student.name,
            courseTitle: course?.title || 'Unknown Course',
            submittedAt: new Date().toISOString().split('T')[0],
            grade: null,
            feedback: '',
            files: []
          };
        });
      });

      if (newSubmissions.length > 0) {
        setSubmissionsList(prev => [...prev, ...newSubmissions]);
      }
    }
  }, [students]);

  // ===== Filter submissions based on search query and filter status =====
  const filteredSubmissions = submissionsList.filter(sub => {
    const matchesSearch = sub.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.assignmentId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' ||
      (filter === 'pending' && sub.grade === null) ||
      (filter === 'graded' && sub.grade !== null);
    return matchesSearch && matchesFilter;
  });

  // ===== Auto-focus the grade input when the modal opens =====
  useEffect(() => {
    if (selectedSubmission && gradeInputRef.current) {
      gradeInputRef.current.focus();
    }
  }, [selectedSubmission]);

  /* ==========================================================
     HANDLERS
     ========================================================== */
  const handleGradeSubmit = () => {
    if (!gradeValue || parseFloat(gradeValue) < 0 || parseFloat(gradeValue) > 100) {
      toast.error('Please enter a valid grade between 0 and 100');
      return;
    }

    setIsSubmitting(true);
    // Simulate a network request
    setTimeout(() => {
      setSubmissionsList(prev =>
        prev.map(sub =>
          sub.id === selectedSubmission.id
            ? { ...sub, grade: parseInt(gradeValue), feedback: feedbackText }
            : sub
        )
      );
      toast.success('Grade submitted successfully!');
      setSelectedSubmission(null);
      setGradeValue('');
      setFeedbackText('');
      setIsSubmitting(false);
    }, 800);
  };

  const openGradeModal = (sub) => {
    setSelectedSubmission(sub);
    setGradeValue(sub.grade !== null ? sub.grade.toString() : '');
    setFeedbackText(sub.feedback || '');
  };

  return (
    <div className="space-y-6">
      {/* --- PAGE HEADER --- */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white gradient-text">Grade Assignments</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Review student submissions and provide grades & feedback.</p>
      </motion.div>

      {/* --- FILTERS & SEARCH --- */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by student or assignment..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'graded'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-primary-500 text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-700'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* --- SUBMISSIONS TABLE --- */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Student</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Assignment</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Submitted</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Grade</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredSubmissions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-500">No submissions found.</td>
                </tr>
              ) : (
                filteredSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-gray-50 dark:hover:bg-dark-800/50 transition-colors">
                    <td className="py-3 px-4 font-medium">{sub.studentName}</td>
                    <td className="py-3 px-4">{sub.assignmentId}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{sub.submittedAt}</td>
                    <td className="py-3 px-4">
                      {sub.grade !== null ? (
                        <span className="font-semibold text-green-500">{sub.grade}%</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={sub.grade !== null ? 'success' : 'warning'}>
                        {sub.grade !== null ? 'Graded' : 'Pending'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => openGradeModal(sub)}
                        className="px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-500 text-sm hover:bg-primary-500 hover:text-white transition-colors"
                      >
                        {sub.grade !== null ? 'Edit Grade' : 'Grade'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* --- GRADE MODAL --- */}
      <Modal isOpen={!!selectedSubmission} onClose={() => setSelectedSubmission(null)} title="Grade Submission">
        {selectedSubmission && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700">
              <p><strong>Student:</strong> {selectedSubmission.studentName}</p>
              <p><strong>Assignment:</strong> {selectedSubmission.assignmentId}</p>
              <p><strong>Submitted:</strong> {selectedSubmission.submittedAt}</p>
              {selectedSubmission.files.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm font-medium">Attachments:</p>
                  {selectedSubmission.files.map((file, i) => (
                    <a key={i} href={file.url} target="_blank" rel="noopener noreferrer" className="text-primary-500 text-sm flex items-center gap-1 hover:underline">
                      <Download className="w-3 h-3" /> {file.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <Input
              ref={gradeInputRef}
              label="Grade (%)"
              type="number"
              value={gradeValue}
              onChange={(e) => setGradeValue(e.target.value)}
              placeholder="0-100"
              min={0}
              max={100}
            />

            <Textarea
              label="Feedback"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              rows={4}
              placeholder="Provide feedback to the student..."
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setSelectedSubmission(null)}>
                Cancel
              </Button>
              <Button onClick={handleGradeSubmit} isLoading={isSubmitting}>
                Submit Grade
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}