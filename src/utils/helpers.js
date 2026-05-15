/* ==========================================================
   📦 ENHANCED FILE: helpers.js
   🔖 DESCRIPTION:
   Shared utility functions for the entire application.
   Includes formatting, string manipulation, ID generation,
   debouncing, and common UI helpers.
   Handles edge cases and provides fallback values for robustness.
   ========================================================== */

/**
 * Formats a duration in seconds into a human-readable string.
 * @param {number} seconds - The duration in seconds.
 * @returns {string} Formatted duration (e.g., "2h 30m" or "45m").
 */
export const formatDuration = (seconds) => {
  if (seconds == null || seconds < 0) return '0m';
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};

/**
 * Formats a date string into a readable date.
 * @param {string} dateString - ISO date string.
 * @returns {string} Formatted date (e.g., "Jan 15, 2024") or 'Invalid Date' on error.
 */
export const formatDate = (dateString) => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Invalid Date';
  }
};

/**
 * Returns a relative time string (e.g., "2h ago").
 * @param {string} dateString - ISO date string.
 * @returns {string} Relative time string or 'Invalid Date' on error.
 */
export const formatRelativeTime = (dateString) => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    const now = new Date();
    const diff = now - date;
    if (diff < 0) return 'In the future'; // Handle future dates gracefully
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return formatDate(dateString);
  } catch {
    return 'Invalid Date';
  }
};

/**
 * Truncates text to a specified length and adds '...'.
 * @param {string} text - The text to truncate.
 * @param {number} maxLength - Maximum allowed length (default 100).
 * @returns {string} Truncated text.
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (maxLength <= 0) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Generates a unique ID using crypto.randomUUID() with a fallback.
 * @returns {string} A unique ID string.
 */
export const generateId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older browsers
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
};

/**
 * Debounces a function to limit how often it can be called.
 * @param {Function} func - The function to debounce.
 * @param {number} wait - Wait time in milliseconds.
 * @returns {Function} Debounced function.
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Gets initials from a name (e.g., "John Doe" -> "JD").
 * @param {string} name - Full name.
 * @returns {string} Uppercase initials (max 2 chars).
 */
export const getInitials = (name) => {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return parts.slice(0, 2).map(n => n.charAt(0).toUpperCase()).join('');
};

/**
 * Returns a Tailwind color class for a given priority level.
 * @param {string} priority - Priority level ('low', 'medium', 'high', 'urgent').
 * @returns {string} Tailwind background color class.
 */
export const getPriorityColor = (priority) => {
  const colors = {
    low: 'bg-blue-500',
    medium: 'bg-yellow-500',
    high: 'bg-orange-500',
    urgent: 'bg-red-500',
  };
  return colors[priority] || 'bg-gray-500';
};

/**
 * Returns a Tailwind color class for a given task status.
 * @param {string} status - Task status ('todo', 'in-progress', 'review', 'done').
 * @returns {string} Tailwind background color class.
 */
export const getStatusColor = (status) => {
  const colors = {
    todo: 'bg-gray-500',
    'in-progress': 'bg-yellow-500',
    review: 'bg-purple-500',
    done: 'bg-green-500',
  };
  return colors[status] || 'bg-gray-500';
};

/**
 * Returns a Lucide icon name for a given file type.
 * @param {string} type - File extension or MIME type.
 * @returns {string} Lucide icon name (e.g., 'FileText', 'Image').
 */
export const getFileIcon = (type) => {
  const icons = {
    pdf: 'FileText',
    doc: 'FileText',
    docx: 'FileText',
    jpg: 'Image',
    jpeg: 'Image',
    png: 'Image',
    mp4: 'Video',
    zip: 'Archive',
    code: 'Code',
  };
  // Normalize input (remove leading dot if present)
  const ext = type.replace(/^\./, '').toLowerCase();
  return icons[ext] || 'File';
};

/**
 * Joins class names conditionally, filtering out falsy values.
 * @param {...string} classes - Class names to join.
 * @returns {string} A single string of valid class names.
 */
export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

/* ==========================================================
   NEW UTILITIES (Added for extra functionality)
   ========================================================== */

/**
 * Pauses execution for a given number of milliseconds.
 * @param {number} ms - Milliseconds to sleep.
 * @returns {Promise} A promise that resolves after the delay.
 */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Pluralizes a word based on a count.
 * @param {number} count - The count to determine pluralization.
 * @param {string} singular - The singular form of the word.
 * @param {string} plural - The plural form of the word (optional).
 * @returns {string} The correctly pluralized word.
 */
export const pluralize = (count, singular, plural = `${singular}s`) => {
  return count === 1 ? singular : plural;
};

/**
 * Checks if the code is running on a mobile device.
 * @returns {boolean} True if the device is mobile.
 */
export const isMobile = () => {
  if (typeof window === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|BlackBerry|Windows Phone/i.test(
    navigator.userAgent
  );
};

/**
 * Calculates a percentage value.
 * @param {number} part - The part value.
 * @param {number} total - The total value.
 * @returns {number} The percentage (0-100).
 */
export const calculatePercentage = (part, total) => {
  if (total === 0) return 0;
  return Math.min(100, Math.round((part / total) * 100));
};