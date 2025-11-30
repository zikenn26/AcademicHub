// Article Types
export type ArticleCategory = 
  | 'phd'
  | 'postdoc'
  | 'faculty'
  | 'conference'
  | 'scholarship'
  | 'grant'
  | 'workshop'
  | 'internship'
  | 'fellowship'
  | 'award';

export type Discipline = 
  | 'computer-science'
  | 'engineering'
  | 'physics'
  | 'mathematics'
  | 'biology'
  | 'chemistry'
  | 'medicine'
  | 'economics'
  | 'business'
  | 'social-sciences'
  | 'humanities'
  | 'arts'
  | 'law'
  | 'education'
  | 'environmental'
  | 'interdisciplinary';

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: ArticleCategory;
  disciplines: Discipline[];
  organization: string;
  location: string;
  country: string;
  url: string;
  sourceId: string;
  deadline?: Date;
  startDate?: Date;
  endDate?: Date;
  salary?: string;
  funding?: string;
  eligibility?: string[];
  benefits?: string[];
  applicationProcess?: string;
  contactEmail?: string;
  imageUrl?: string;
  tags: string[];
  isVerified: boolean;
  isFeatured: boolean;
  viewCount: number;
  savedCount: number;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date;
}

// Source Types
export type SourceType = 'rss' | 'api' | 'scraper' | 'manual';

export interface Source {
  id: string;
  name: string;
  type: SourceType;
  url: string;
  logoUrl?: string;
  category: ArticleCategory;
  isActive: boolean;
  lastFetchedAt?: Date;
  fetchIntervalMinutes: number;
  successRate: number;
  articleCount: number;
  createdAt: Date;
}

// User Types
export type UserRole = 'user' | 'admin' | 'moderator';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  interests: {
    categories: ArticleCategory[];
    disciplines: Discipline[];
    locations: string[];
  };
  savedArticles: string[];
  notificationPreferences: NotificationPreferences;
  createdAt: Date;
  lastLoginAt: Date;
}

// Notification Types
export type NotificationFrequency = 'immediate' | 'daily' | 'weekly' | 'none';

export interface NotificationPreferences {
  email: boolean;
  browser: boolean;
  frequency: NotificationFrequency;
  categories: ArticleCategory[];
  deadlineReminders: boolean;
  deadlineReminderDays: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  articleId?: string;
  type: 'new_article' | 'deadline_reminder' | 'digest' | 'system';
  isRead: boolean;
  createdAt: Date;
}

// Filter Types
export interface ArticleFilters {
  search?: string;
  categories?: ArticleCategory[];
  disciplines?: Discipline[];
  locations?: string[];
  dateRange?: {
    start?: Date;
    end?: Date;
  };
  deadlineRange?: {
    start?: Date;
    end?: Date;
  };
  hasDeadline?: boolean;
  isVerified?: boolean;
  isFeatured?: boolean;
}

export type SortOption = 'latest' | 'deadline' | 'relevance' | 'popular';

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Analytics Types
export interface DashboardStats {
  totalArticles: number;
  totalSources: number;
  totalUsers: number;
  articlesToday: number;
  activeSourcesCount: number;
  categoryBreakdown: Record<ArticleCategory, number>;
  recentActivity: ActivityLog[];
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: Date;
}

// Category metadata for UI
export interface CategoryInfo {
  id: ArticleCategory;
  label: string;
  description: string;
  icon: string;
  color: string;
}

export interface DisciplineInfo {
  id: Discipline;
  label: string;
  icon: string;
}

