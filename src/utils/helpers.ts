import { v4 as uuidv4 } from 'uuid';
import { format, formatDistanceToNow, differenceInDays, isPast, isFuture } from 'date-fns';

export const generateId = (): string => uuidv4();

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'MMM d, yyyy');
};

export const formatDateTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'MMM d, yyyy h:mm a');
};

export const formatRelativeTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
};

export const getDaysUntilDeadline = (deadline: Date | string): number => {
  const d = typeof deadline === 'string' ? new Date(deadline) : deadline;
  return differenceInDays(d, new Date());
};

export const getDeadlineStatus = (deadline: Date | string): { 
  label: string; 
  color: string; 
  urgent: boolean;
} => {
  const d = typeof deadline === 'string' ? new Date(deadline) : deadline;
  const days = getDaysUntilDeadline(d);
  
  if (isPast(d)) {
    return { label: 'Expired', color: 'text-surface-400 bg-surface-100', urgent: false };
  }
  
  if (days <= 3) {
    return { label: `${days} day${days !== 1 ? 's' : ''} left`, color: 'text-error-600 bg-error-50', urgent: true };
  }
  
  if (days <= 7) {
    return { label: `${days} days left`, color: 'text-warning-600 bg-warning-50', urgent: true };
  }
  
  if (days <= 30) {
    return { label: `${days} days left`, color: 'text-accent-600 bg-accent-50', urgent: false };
  }
  
  return { label: formatDate(d), color: 'text-surface-600 bg-surface-100', urgent: false };
};

export const isDeadlineSoon = (deadline: Date | string, days: number = 7): boolean => {
  const d = typeof deadline === 'string' ? new Date(deadline) : deadline;
  return isFuture(d) && getDaysUntilDeadline(d) <= days;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim();
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const hashString = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), wait);
  };
};

export const classNames = (...classes: (string | boolean | undefined | null)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const getRandomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const pick = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const pickMultiple = <T>(array: T[], count: number): T[] => {
  const shuffled = shuffleArray(array);
  return shuffled.slice(0, Math.min(count, array.length));
};

// Storage helpers
export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  },
  
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Failed to remove from localStorage:', e);
    }
  },
};

