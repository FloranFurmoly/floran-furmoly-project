/* ==========================================================
   📦 UPDATED FILE: TaskManager.jsx
   🔖 DESCRIPTION:
   Full-featured task management page with Kanban board and list views.
   Uses global search from uiStore for consistent filtering across the dashboard.
   
   ✨ ENHANCEMENTS & FIXES:
   1. REMOVED: Unused `setSearchQuery` from `useUIStore` destructuring.
   2. REMOVED: Empty `useEffect` that was not performing any actions.
   3. SIMPLIFIED: `filteredTasks` logic now directly filters the tasks array using the global search query, avoiding confusion with the store's internal state.
   ========================================================== */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus, Search, Filter, Grid3X3, List, Calendar, Flag,
  Clock, CheckCircle2, Circle, X, ChevronDown, Paperclip,
  MessageSquare, Trash2, Edit3, Save, MoreHorizontal, Upload,
  File, Image as ImageIcon, Download, GripVertical, ListChecks,
  Check, ArrowUpDown, SortAsc, AlertTriangle
} from 'lucide-react'
import { useTaskStore } from '@/store/taskStore'
import { useUIStore } from '@/store/uiStore'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input, Select } from '@/components/ui/Input'
import toast from 'react-hot-toast'

/* ==========================================================
   CONSTANTS: Priority and Status Configurations
   ========================================================== */
const priorityConfig = {
  low: { color: 'bg-blue-500', label: 'Low', text: 'text-blue-500', gradient: 'from-blue-400 to-blue-600' },
  medium: { color: 'bg-yellow-500', label: 'Medium', text: 'text-yellow-500', gradient: 'from-yellow-400 to-yellow-600' },
  high: { color: 'bg-orange-500', label: 'High', text: 'text-orange-500', gradient: 'from-orange-400 to-orange-600' },
  urgent: { color: 'bg-red-500', label: 'Urgent', text: 'text-red-500', gradient: 'from-red-400 to-red-600' },
}

const statusConfig = {
  todo: { color: 'bg-gray-500', label: 'To Do', bg: 'bg-gray-50 dark:bg-gray-900/30' },
  'in-progress': { color: 'bg-yellow-500', label: 'In Progress', bg: 'bg-yellow-50 dark:bg-yellow-900/10' },
  review: { color: 'bg-purple-500', label: 'Review', bg: 'bg-purple-50 dark:bg-purple-900/10' },
  done: { color: 'bg-green-500', label: 'Done', bg: 'bg-green-50 dark:bg-green-900/10' },
}

/* ==========================================================
   MAIN COMPONENT: TaskManager
   ========================================================== */
export default function TaskManager() {
  const {
    tasks, columns, viewMode, filter,
    addTask, updateTask, deleteTask, moveTask,
    addAttachment, removeAttachment, addComment, addSubtask, toggleSubtask,
    setViewMode, setFilter, getTaskStats
  } = useTaskStore()

  // ✅ Use global search from UI store
  const { searchQuery } = useUIStore()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showTaskDetail, setShowTaskDetail] = useState(null)
  const [editingTask, setEditingTask] = useState(null)
  const [newSubtaskText, setNewSubtaskText] = useState('')
  const [newComment, setNewComment] = useState('')
  const [taskToDelete, setTaskToDelete] = useState(null)

  const stats = getTaskStats()
  
  // ✅ Filter tasks by status (using the store's 'filter' state) and global search query
  const filteredTasks = tasks.filter(task => {
    // Status filter
    if (filter !== 'all' && task.status !== filter) return false
    // Global search filter
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      task.title?.toLowerCase().includes(query) ||
      task.description?.toLowerCase().includes(query) ||
      task.priority?.toLowerCase().includes(query) ||
      task.status?.toLowerCase().includes(query)
    )
  })

  /* ==========================================================
     HANDLERS
     ========================================================== */
  const handleCreateTask = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const task = {
      title: formData.get('title'),
      description: formData.get('description'),
      priority: formData.get('priority'),
      status: formData.get('status'),
      dueDate: formData.get('dueDate'),
      courseId: formData.get('courseId') || null,
    }
    addTask(task)
    setShowCreateModal(false)
    toast.success('Task created!')
  }

  const handleFileUpload = (e, taskId) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const attachment = {
        id: Date.now() + Math.random(),
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: file.type,
        url: URL.createObjectURL(file),
        uploadedAt: new Date().toISOString()
      }
      addAttachment(taskId, attachment)
    })
    toast.success(`${files.length} file(s) attached!`)
  }

  const handleAddSubtask = (taskId) => {
    if (!newSubtaskText.trim()) return
    addSubtask(taskId, { title: newSubtaskText })
    setNewSubtaskText('')
    toast.success('Subtask added!')
  }

  const handleAddComment = (taskId) => {
    if (!newComment.trim()) return
    addComment(taskId, { text: newComment, author: 'You' })
    setNewComment('')
    toast.success('Comment added!')
  }

  const confirmDeleteTask = (taskId) => {
    deleteTask(taskId)
    setTaskToDelete(null)
    toast.success('Task deleted')
  }

  /* ==========================================================
     RENDER: STATS ROW
     ========================================================== */
  const renderStats = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { label: 'Total', value: stats.total, color: 'bg-gray-500' },
        { label: 'Completed', value: stats.completed, color: 'bg-green-500' },
        { label: 'In Progress', value: stats.inProgress, color: 'bg-yellow-500' },
        { label: 'Overdue', value: stats.overdue, color: 'bg-red-500' },
      ].map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -4, scale: 1.02 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardBody className="p-4 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${stat.color}/10 flex items-center justify-center`}>
                <div className={`w-3 h-3 rounded-full ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      ))}
    </div>
  )

  /* ==========================================================
     RENDER: BOARD VIEW
     ========================================================== */
  const renderBoardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {columns.map((column) => {
        const columnTasks = filteredTasks.filter(t => t.status === column.id)
        return (
          <div key={column.id} className="flex flex-col">
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: column.color }} />
                <h3 className="font-semibold text-gray-900 dark:text-white">{column.title}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">({columnTasks.length})</span>
              </div>
            </div>
            <div className="space-y-3 min-h-[200px] bg-gray-50/50 dark:bg-dark-800/30 rounded-xl p-2">
              <AnimatePresence>
                {columnTasks.length === 0 ? (
                  <div className="flex items-center justify-center h-32 text-gray-400 text-sm italic border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                    Drop tasks here
                  </div>
                ) : (
                  columnTasks.map((task, index) => (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      onClick={() => setShowTaskDetail(task)}
                      className="cursor-pointer"
                    >
                      <Card className="group hover:shadow-md transition-shadow border-l-4" style={{ borderColor: priorityConfig[task.priority]?.color }}>
                        <CardBody className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <Badge 
                              variant={task.priority === 'urgent' ? 'danger' : task.priority === 'high' ? 'warning' : task.priority === 'medium' ? 'accent' : 'info'} 
                              size="xs"
                            >
                              {priorityConfig[task.priority]?.label}
                            </Badge>
                            <button
                              onClick={(e) => { e.stopPropagation(); setTaskToDelete(task.id); }}
                              className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-all"
                              aria-label="Delete task"
                            >
                              <Trash2 className="w-3 h-3 text-red-500" />
                            </button>
                          </div>
                          <h4 className="font-medium text-gray-900 dark:text-white mb-1">{task.title}</h4>
                          {task.description && (
                            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{task.description}</p>
                          )}
                          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                            <div className="flex items-center gap-3">
                              {task.dueDate && (
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {new Date(task.dueDate).toLocaleDateString()}
                                </span>
                              )}
                              {task.attachments?.length > 0 && (
                                <span className="flex items-center gap-1">
                                  <Paperclip className="w-3 h-3" />
                                  {task.attachments.length}
                                </span>
                              )}
                              {task.comments?.length > 0 && (
                                <span className="flex items-center gap-1">
                                  <MessageSquare className="w-3 h-3" />
                                  {task.comments.length}
                                </span>
                              )}
                            </div>
                            {task.subtasks?.length > 0 && (
                              <span className="text-xs bg-gray-100 dark:bg-dark-700 px-2 py-0.5 rounded-full">
                                {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length}
                              </span>
                            )}
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        )
      })}
    </div>
  )

  /* ==========================================================
     RENDER: LIST VIEW
     ========================================================== */
  const renderListView = () => (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Task</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Status</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Priority</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Due Date</th>
              <th className="text-right px-6 py-3 text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {filteredTasks.map((task) => (
              <tr
                key={task.id}
                onClick={() => setShowTaskDetail(task)}
                className="hover:bg-gray-50 dark:hover:bg-dark-800/50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{task.title}</p>
                    {task.description && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{task.description}</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge 
                    variant={task.status === 'done' ? 'success' : task.status === 'in-progress' ? 'warning' : task.status === 'review' ? 'info' : 'ghost'}
                    size="sm"
                  >
                    {statusConfig[task.status]?.label}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${priorityConfig[task.priority]?.color}`} />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{priorityConfig[task.priority]?.label}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                  {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={(e) => { e.stopPropagation(); setTaskToDelete(task.id); }}
                    className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                    aria-label="Delete task"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )

  /* ==========================================================
     RENDER: TASK DETAIL MODAL
     ========================================================== */
  const renderTaskDetailModal = () => (
    <AnimatePresence>
      {showTaskDetail && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setShowTaskDetail(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-dark-900 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <Badge 
                  variant={showTaskDetail.priority === 'urgent' ? 'danger' : showTaskDetail.priority === 'high' ? 'warning' : showTaskDetail.priority === 'medium' ? 'accent' : 'info'}
                >
                  {priorityConfig[showTaskDetail.priority]?.label}
                </Badge>
                <Badge variant={showTaskDetail.status === 'done' ? 'success' : showTaskDetail.status === 'in-progress' ? 'warning' : 'ghost'}>
                  {statusConfig[showTaskDetail.status]?.label}
                </Badge>
              </div>
              <button
                onClick={() => setShowTaskDetail(null)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{showTaskDetail.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{showTaskDetail.description}</p>

              {/* Status Actions */}
              <div className="flex flex-wrap gap-2 mb-6">
                {Object.entries(statusConfig).map(([key, config]) => (
                  <button
                    key={key}
                    onClick={() => { moveTask(showTaskDetail.id, key); toast.success(`Moved to ${config.label}`); }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      showTaskDetail.status === key
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-700'
                    }`}
                  >
                    {config.label}
                  </button>
                ))}
              </div>

              {/* Subtasks */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <ListChecks className="w-4 h-4" />
                  Subtasks ({showTaskDetail.subtasks?.filter(st => st.completed).length || 0}/{showTaskDetail.subtasks?.length || 0})
                </h3>
                <div className="space-y-2 mb-3">
                  {showTaskDetail.subtasks?.map((subtask) => (
                    <div
                      key={subtask.id}
                      onClick={() => toggleSubtask(showTaskDetail.id, subtask.id)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-800 cursor-pointer transition-colors"
                    >
                      {subtask.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400" />
                      )}
                      <span className={`text-sm ${subtask.completed ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSubtaskText}
                    onChange={(e) => setNewSubtaskText(e.target.value)}
                    placeholder="Add a subtask..."
                    onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask(showTaskDetail.id)}
                    className="flex-1 px-3 py-2 rounded-lg bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                  <Button size="sm" onClick={() => handleAddSubtask(showTaskDetail.id)}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Attachments */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Paperclip className="w-4 h-4" />
                  Attachments
                </h3>

                <div className="relative mb-3">
                  <input
                    type="file"
                    multiple
                    onChange={(e) => handleFileUpload(e, showTaskDetail.id)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-4 text-center hover:border-primary-500 transition-colors">
                    <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">Click to upload files</p>
                  </div>
                </div>

                {showTaskDetail.attachments?.length > 0 && (
                  <div className="space-y-2">
                    {showTaskDetail.attachments.map((file) => (
                      <div key={file.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700">
                        <File className="w-5 h-5 text-primary-500" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{file.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{file.size}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <a href={file.url} download={file.name} className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-dark-700">
                            <Download className="w-4 h-4 text-gray-500" />
                          </a>
                          <button
                            onClick={() => removeAttachment(showTaskDetail.id, file.id)}
                            className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/20"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Comments */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Comments ({showTaskDetail.comments?.length || 0})
                </h3>
                <div className="space-y-3 mb-3 max-h-48 overflow-y-auto">
                  {showTaskDetail.comments?.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-white">{comment.author[0]}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{comment.author}</span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    onKeyDown={(e) => e.key === 'Enter' && handleAddComment(showTaskDetail.id)}
                    className="flex-1 px-3 py-2 rounded-lg bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                  <Button size="sm" onClick={() => handleAddComment(showTaskDetail.id)}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  /* ==========================================================
     RENDER: DELETE CONFIRMATION MODAL
     ========================================================== */
  const renderDeleteConfirmationModal = () => (
    <AnimatePresence>
      {taskToDelete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setTaskToDelete(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-dark-900 rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gray-200 dark:border-gray-800"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-red-500/10 text-red-500">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Delete Task?</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
              This action cannot be undone. All subtasks and attachments will be permanently removed.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setTaskToDelete(null)}>
                Cancel
              </Button>
              <Button className="flex-1 bg-red-500 hover:bg-red-600" onClick={() => confirmDeleteTask(taskToDelete)}>
                Delete
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  /* ==========================================================
     MAIN RENDER
     ========================================================== */
  return (
    <div className="space-y-6">
      {/* --- HEADER --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white gradient-text">Task Manager</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {stats.completed}/{stats.total} tasks completed • {stats.overdue} overdue
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-56 pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>
          <div className="flex items-center bg-gray-100 dark:bg-dark-800 rounded-xl p-1">
            <button
              onClick={() => setViewMode('board')}
              aria-label="Board view"
              className={`p-2 rounded-lg transition-colors ${viewMode === 'board' ? 'bg-white dark:bg-dark-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-dark-700'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-dark-700 shadow-sm' : 'hover:bg-gray-200 dark:hover:bg-dark-700'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <Button onClick={() => setShowCreateModal(true)} leftIcon={<Plus className="w-4 h-4" />}>
            New Task
          </Button>
        </div>
      </motion.div>

      {/* --- STATS --- */}
      {renderStats()}

      {/* --- BOARD / LIST VIEW --- */}
      {viewMode === 'board' ? renderBoardView() : renderListView()}

      {/* --- CREATE TASK MODAL --- */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Task"
      >
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Title</label>
            <input
              name="title"
              required
              placeholder="What needs to be done?"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
            <textarea
              name="description"
              rows={3}
              placeholder="Add more details..."
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Priority</label>
              <select
                name="priority"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Status</label>
              <select
                name="status"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Due Date</label>
            <input
              name="dueDate"
              type="date"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Task</Button>
          </div>
        </form>
      </Modal>

      {/* --- TASK DETAIL MODAL --- */}
      {renderTaskDetailModal()}

      {/* --- DELETE CONFIRMATION MODAL --- */}
      {renderDeleteConfirmationModal()}
    </div>
  )
}