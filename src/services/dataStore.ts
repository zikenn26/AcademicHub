import type { 
  Article, 
  Source, 
  User, 
  Notification,
  ArticleFilters,
  SortOption,
  PaginatedResponse,
  DashboardStats,
  ActivityLog,
  ArticleCategory,
} from '../types';
import { getRealOpportunities } from './realOpportunities';
import { fetchAllFeeds } from './rssFeedService';
import { generateId, storage, hashString } from '../utils/helpers';
import { isAfter, isBefore, subDays } from 'date-fns';
import { DEFAULT_NOTIFICATION_PREFERENCES } from '../constants';

// Data version - increment this to force a data refresh
const DATA_VERSION = 7; // v7: Added conferences, PhDs, postdocs, grants, internships

// In-memory data store
class DataStore {
  private articles: Map<string, Article> = new Map();
  private sources: Map<string, Source> = new Map();
  private users: Map<string, User> = new Map();
  private notifications: Map<string, Notification> = new Map();
  private activityLogs: ActivityLog[] = [];
  private contentHashes: Set<string> = new Set();
  private initialized = false;

  constructor() {
    this.initialize();
  }

  private initialize() {
    if (this.initialized) return;
    
    // Check data version - clear old data if version changed
    const savedVersion = storage.get('academichub_version', 0);
    if (savedVersion !== DATA_VERSION) {
      console.log(`Data version changed (${savedVersion} -> ${DATA_VERSION}), regenerating data with REAL opportunities...`);
      storage.remove('academichub_data');
      storage.set('academichub_version', DATA_VERSION);
    }
    
    // Try to load from localStorage first
    const savedData = storage.get('academichub_data', null);
    
    if (savedData) {
      this.loadFromStorage(savedData);
    } else {
      // Load REAL verified opportunities instead of mock data
      const realArticles = getRealOpportunities();
      
      realArticles.forEach(a => {
        this.articles.set(a.id, a);
        this.contentHashes.add(hashString(a.title + a.organization));
      });
      
      // Create real sources
      const sources = this.createRealSources();
      sources.forEach(s => this.sources.set(s.id, s));
      
      // Create default users
      const users = this.createDefaultUsers(realArticles);
      users.forEach(u => this.users.set(u.id, u));
      
      // Create sample notifications
      const notifications = this.createSampleNotifications(realArticles);
      notifications.forEach(n => this.notifications.set(n.id, n));
      
      this.logActivity('System initialized with REAL verified opportunities');
    }
    
    this.initialized = true;
  }

  private loadFromStorage(data: Record<string, unknown>) {
    try {
      const articles = data.articles as Article[];
      const sources = data.sources as Source[];
      const users = data.users as User[];
      const notifications = data.notifications as Notification[];
      
      articles?.forEach(a => {
        const article = { ...a, deadline: a.deadline ? new Date(a.deadline) : undefined, createdAt: new Date(a.createdAt), updatedAt: new Date(a.updatedAt), publishedAt: new Date(a.publishedAt) };
        this.articles.set(a.id, article);
        this.contentHashes.add(hashString(a.title + a.organization));
      });
      
      sources?.forEach(s => this.sources.set(s.id, { ...s, createdAt: new Date(s.createdAt), lastFetchedAt: s.lastFetchedAt ? new Date(s.lastFetchedAt) : undefined }));
      users?.forEach(u => this.users.set(u.id, { ...u, createdAt: new Date(u.createdAt), lastLoginAt: new Date(u.lastLoginAt) }));
      notifications?.forEach(n => this.notifications.set(n.id, { ...n, createdAt: new Date(n.createdAt) }));
    } catch (e) {
      console.error('Failed to load from storage, loading fresh real data:', e);
      // Clear corrupted data and reload
      storage.remove('academichub_data');
      
      const realArticles = getRealOpportunities();
      realArticles.forEach(a => {
        this.articles.set(a.id, a);
        this.contentHashes.add(hashString(a.title + a.organization));
      });
      
      const sources = this.createRealSources();
      sources.forEach(s => this.sources.set(s.id, s));
      
      const users = this.createDefaultUsers(realArticles);
      users.forEach(u => this.users.set(u.id, u));
      
      const notifications = this.createSampleNotifications(realArticles);
      notifications.forEach(n => this.notifications.set(n.id, n));
    }
  }

  private createRealSources(): Source[] {
    const now = new Date();
    return [
      {
        id: 'source-conference',
        name: 'Conference Announcements',
        type: 'rss',
        url: 'https://www.wikicfp.com',
        categories: ['conference', 'workshop'],
        isActive: true,
        reliability: 100,
        articleCount: 0,
        createdAt: now,
      },
      {
        id: 'source-phd',
        name: 'PhD Positions Board',
        type: 'api',
        url: 'https://www.findaphd.com',
        categories: ['phd'],
        isActive: true,
        reliability: 100,
        articleCount: 0,
        createdAt: now,
      },
      {
        id: 'source-scholarship',
        name: 'Scholarship Portal',
        type: 'rss',
        url: 'https://www.scholarshipportal.com',
        categories: ['scholarship'],
        isActive: true,
        reliability: 100,
        articleCount: 0,
        createdAt: now,
      },
      {
        id: 'source-faculty',
        name: 'Academic Jobs Portal',
        type: 'scraper',
        url: 'https://www.jobs.ac.uk',
        categories: ['faculty', 'postdoc'],
        isActive: true,
        reliability: 100,
        articleCount: 0,
        createdAt: now,
      },
      {
        id: 'source-fellowship',
        name: 'Fellowship Database',
        type: 'api',
        url: 'https://euraxess.ec.europa.eu',
        categories: ['fellowship', 'grant'],
        isActive: true,
        reliability: 100,
        articleCount: 0,
        createdAt: now,
      },
      {
        id: 'source-internship',
        name: 'Research Internships',
        type: 'api',
        url: 'https://research.google/careers/',
        categories: ['internship'],
        isActive: true,
        reliability: 100,
        articleCount: 0,
        createdAt: now,
      },
    ];
  }

  private createDefaultUsers(articles: Article[]): User[] {
    const now = new Date();
    return [
      {
        id: 'user-1',
        email: 'demo@academichub.com',
        name: 'Demo User',
        avatar: undefined,
        role: 'user',
        interests: {
          categories: ['phd', 'conference', 'scholarship'],
          disciplines: ['computer-science', 'mathematics'],
          locations: ['United States', 'United Kingdom', 'Germany'],
        },
        savedArticles: articles.slice(0, 3).map(a => a.id),
        notificationPreferences: DEFAULT_NOTIFICATION_PREFERENCES,
        createdAt: subDays(now, 30),
        lastLoginAt: now,
      },
      {
        id: 'admin-1',
        email: 'admin@academichub.com',
        name: 'Admin User',
        avatar: undefined,
        role: 'admin',
        interests: {
          categories: [],
          disciplines: [],
          locations: [],
        },
        savedArticles: [],
        notificationPreferences: { ...DEFAULT_NOTIFICATION_PREFERENCES, frequency: 'weekly' },
        createdAt: subDays(now, 365),
        lastLoginAt: now,
      },
    ];
  }

  private createSampleNotifications(articles: Article[]): Notification[] {
    const now = new Date();
    const conferenceArticle = articles.find(a => a.category === 'conference');
    const phdArticle = articles.find(a => a.category === 'phd');
    
    return [
      {
        id: generateId(),
        userId: 'user-1',
        title: 'Welcome to AcademicHub',
        message: 'Browse verified academic opportunities from real sources. All listings link directly to official websites.',
        type: 'system',
        isRead: false,
        createdAt: subDays(now, 1),
      },
      {
        id: generateId(),
        userId: 'user-1',
        title: conferenceArticle ? `Conference: ${conferenceArticle.title}` : 'Conference Deadlines',
        message: conferenceArticle 
          ? `Don't miss the deadline for ${conferenceArticle.organization}!`
          : 'Check upcoming conference deadlines.',
        articleId: conferenceArticle?.id,
        type: 'deadline_reminder',
        isRead: false,
        createdAt: now,
      },
    ];
  }

  private saveToStorage() {
    const data = {
      articles: Array.from(this.articles.values()),
      sources: Array.from(this.sources.values()),
      users: Array.from(this.users.values()),
      notifications: Array.from(this.notifications.values()),
    };
    storage.set('academichub_data', data);
  }

  private logActivity(action: string, details: string = '') {
    const log: ActivityLog = {
      id: generateId(),
      action,
      details,
      timestamp: new Date(),
    };
    this.activityLogs.unshift(log);
    if (this.activityLogs.length > 100) {
      this.activityLogs = this.activityLogs.slice(0, 100);
    }
  }

  // Article methods
  getArticles(
    filters: ArticleFilters = {},
    sort: SortOption = 'latest',
    page: number = 1,
    limit: number = 12
  ): PaginatedResponse<Article> {
    let articles = Array.from(this.articles.values());

    // Apply filters
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      articles = articles.filter(a => 
        a.title.toLowerCase().includes(searchLower) ||
        a.summary.toLowerCase().includes(searchLower) ||
        a.organization.toLowerCase().includes(searchLower) ||
        a.tags.some(t => t.toLowerCase().includes(searchLower))
      );
    }

    if (filters.categories?.length) {
      articles = articles.filter(a => filters.categories!.includes(a.category));
    }

    if (filters.disciplines?.length) {
      articles = articles.filter(a => 
        a.disciplines.some(d => filters.disciplines!.includes(d))
      );
    }

    if (filters.locations?.length) {
      articles = articles.filter(a => filters.locations!.includes(a.country));
    }

    if (filters.dateRange?.start) {
      articles = articles.filter(a => isAfter(a.publishedAt, filters.dateRange!.start!));
    }

    if (filters.dateRange?.end) {
      articles = articles.filter(a => isBefore(a.publishedAt, filters.dateRange!.end!));
    }

    if (filters.deadlineRange?.start) {
      articles = articles.filter(a => 
        a.deadline && isAfter(a.deadline, filters.deadlineRange!.start!)
      );
    }

    if (filters.deadlineRange?.end) {
      articles = articles.filter(a => 
        a.deadline && isBefore(a.deadline, filters.deadlineRange!.end!)
      );
    }

    if (filters.hasDeadline !== undefined) {
      articles = articles.filter(a => 
        filters.hasDeadline ? !!a.deadline : !a.deadline
      );
    }

    if (filters.isVerified !== undefined) {
      articles = articles.filter(a => a.isVerified === filters.isVerified);
    }

    if (filters.isFeatured !== undefined) {
      articles = articles.filter(a => a.isFeatured === filters.isFeatured);
    }

    // Apply sorting
    switch (sort) {
      case 'latest':
        articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
        break;
      case 'deadline':
        articles.sort((a, b) => {
          if (!a.deadline && !b.deadline) return 0;
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return a.deadline.getTime() - b.deadline.getTime();
        });
        break;
      case 'popular':
        articles.sort((a, b) => b.viewCount - a.viewCount);
        break;
      case 'relevance':
        // For relevance, we prioritize featured + verified + recent
        articles.sort((a, b) => {
          const scoreA = (a.isFeatured ? 100 : 0) + (a.isVerified ? 50 : 0) + (30 - Math.min(30, (Date.now() - a.publishedAt.getTime()) / (1000 * 60 * 60 * 24)));
          const scoreB = (b.isFeatured ? 100 : 0) + (b.isVerified ? 50 : 0) + (30 - Math.min(30, (Date.now() - b.publishedAt.getTime()) / (1000 * 60 * 60 * 24)));
          return scoreB - scoreA;
        });
        break;
    }

    // Apply pagination
    const total = articles.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const paginatedArticles = articles.slice(start, start + limit);

    return {
      data: paginatedArticles,
      total,
      page,
      limit,
      totalPages,
    };
  }

  getArticleById(id: string): Article | undefined {
    const article = this.articles.get(id);
    if (article) {
      // Increment view count
      article.viewCount++;
      this.articles.set(id, article);
    }
    return article;
  }

  getFeaturedArticles(limit: number = 6): Article[] {
    return Array.from(this.articles.values())
      .filter(a => a.isFeatured)
      .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
      .slice(0, limit);
  }

  getArticlesByCategory(category: ArticleCategory, limit: number = 10): Article[] {
    return Array.from(this.articles.values())
      .filter(a => a.category === category)
      .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
      .slice(0, limit);
  }

  getRelatedArticles(articleId: string, limit: number = 4): Article[] {
    const article = this.articles.get(articleId);
    if (!article) return [];

    return Array.from(this.articles.values())
      .filter(a => a.id !== articleId)
      .map(a => ({
        article: a,
        score: (a.category === article.category ? 3 : 0) +
               (a.disciplines.some(d => article.disciplines.includes(d)) ? 2 : 0) +
               (a.country === article.country ? 1 : 0),
      }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.article);
  }

  getUpcomingDeadlines(days: number = 14, limit: number = 10): Article[] {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    
    return Array.from(this.articles.values())
      .filter(a => a.deadline && isAfter(a.deadline, now) && isBefore(a.deadline, futureDate))
      .sort((a, b) => a.deadline!.getTime() - b.deadline!.getTime())
      .slice(0, limit);
  }

  addArticle(article: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>): Article | null {
    const contentHash = hashString(article.title + article.organization);
    
    // Check for duplicates
    if (this.contentHashes.has(contentHash)) {
      return null;
    }

    const now = new Date();
    const newArticle: Article = {
      ...article,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };

    this.articles.set(newArticle.id, newArticle);
    this.contentHashes.add(contentHash);
    this.logActivity('Article added', newArticle.title);
    this.saveToStorage();

    return newArticle;
  }

  updateArticle(id: string, updates: Partial<Article>): Article | null {
    const article = this.articles.get(id);
    if (!article) return null;

    const updatedArticle = {
      ...article,
      ...updates,
      id: article.id, // Prevent ID changes
      updatedAt: new Date(),
    };

    this.articles.set(id, updatedArticle);
    this.logActivity('Article updated', updatedArticle.title);
    this.saveToStorage();

    return updatedArticle;
  }

  deleteArticle(id: string): boolean {
    const article = this.articles.get(id);
    if (!article) return false;

    this.articles.delete(id);
    this.contentHashes.delete(hashString(article.title + article.organization));
    this.logActivity('Article deleted', article.title);
    this.saveToStorage();

    return true;
  }

  // Source methods
  getSources(): Source[] {
    return Array.from(this.sources.values());
  }

  getSourceById(id: string): Source | undefined {
    return this.sources.get(id);
  }

  addSource(source: Omit<Source, 'id' | 'createdAt' | 'articleCount'>): Source {
    const newSource: Source = {
      ...source,
      id: generateId(),
      createdAt: new Date(),
      articleCount: 0,
    };

    this.sources.set(newSource.id, newSource);
    this.logActivity('Source added', newSource.name);
    this.saveToStorage();

    return newSource;
  }

  updateSource(id: string, updates: Partial<Source>): Source | null {
    const source = this.sources.get(id);
    if (!source) return null;

    const updatedSource = {
      ...source,
      ...updates,
      id: source.id,
    };

    this.sources.set(id, updatedSource);
    this.logActivity('Source updated', updatedSource.name);
    this.saveToStorage();

    return updatedSource;
  }

  deleteSource(id: string): boolean {
    const source = this.sources.get(id);
    if (!source) return false;

    this.sources.delete(id);
    this.logActivity('Source deleted', source.name);
    this.saveToStorage();

    return true;
  }

  // User methods
  getUsers(): User[] {
    return Array.from(this.users.values());
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  updateUser(id: string, updates: Partial<User>): User | null {
    const user = this.users.get(id);
    if (!user) return null;

    const updatedUser = {
      ...user,
      ...updates,
      id: user.id,
    };

    this.users.set(id, updatedUser);
    this.saveToStorage();

    return updatedUser;
  }

  toggleSavedArticle(userId: string, articleId: string): boolean {
    const user = this.users.get(userId);
    if (!user) return false;

    const article = this.articles.get(articleId);
    if (!article) return false;

    const index = user.savedArticles.indexOf(articleId);
    if (index === -1) {
      user.savedArticles.push(articleId);
      article.savedCount++;
    } else {
      user.savedArticles.splice(index, 1);
      article.savedCount = Math.max(0, article.savedCount - 1);
    }

    this.users.set(userId, user);
    this.articles.set(articleId, article);
    this.saveToStorage();

    return index === -1; // Returns true if article was saved, false if unsaved
  }

  getSavedArticles(userId: string): Article[] {
    const user = this.users.get(userId);
    if (!user) return [];

    return user.savedArticles
      .map(id => this.articles.get(id))
      .filter((a): a is Article => !!a);
  }

  // Notification methods
  getNotifications(userId: string): Notification[] {
    return Array.from(this.notifications.values())
      .filter(n => n.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  getUnreadCount(userId: string): number {
    return Array.from(this.notifications.values())
      .filter(n => n.userId === userId && !n.isRead)
      .length;
  }

  markNotificationRead(id: string): void {
    const notification = this.notifications.get(id);
    if (notification) {
      notification.isRead = true;
      this.notifications.set(id, notification);
      this.saveToStorage();
    }
  }

  markAllNotificationsRead(userId: string): void {
    this.notifications.forEach((notification, id) => {
      if (notification.userId === userId && !notification.isRead) {
        notification.isRead = true;
        this.notifications.set(id, notification);
      }
    });
    this.saveToStorage();
  }

  addNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Notification {
    const newNotification: Notification = {
      ...notification,
      id: generateId(),
      createdAt: new Date(),
    };

    this.notifications.set(newNotification.id, newNotification);
    this.saveToStorage();

    return newNotification;
  }

  // Analytics methods
  getDashboardStats(): DashboardStats {
    const articles = Array.from(this.articles.values());
    const sources = Array.from(this.sources.values());
    const users = Array.from(this.users.values());
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const categoryBreakdown = articles.reduce((acc, article) => {
      acc[article.category] = (acc[article.category] || 0) + 1;
      return acc;
    }, {} as Record<ArticleCategory, number>);

    return {
      totalArticles: articles.length,
      totalSources: sources.length,
      totalUsers: users.length,
      articlesToday: articles.filter(a => a.createdAt >= today).length,
      activeSourcesCount: sources.filter(s => s.isActive).length,
      categoryBreakdown,
      recentActivity: this.activityLogs.slice(0, 10),
    };
  }

  // Refresh data - reloads real verified opportunities
  // Note: This app uses curated, verified opportunities from real sources
  // All links point to official institution websites
  refreshData(): Article[] {
    this.logActivity('Refreshing verified opportunities...');
    
    // Reload all real opportunities
    const realArticles = getRealOpportunities();
    const newArticles: Article[] = [];
    
    for (const article of realArticles) {
      const contentHash = hashString(article.title + article.organization);
      
      if (!this.contentHashes.has(contentHash)) {
        this.articles.set(article.id, article);
        this.contentHashes.add(contentHash);
        newArticles.push(article);
      }
    }
    
    // Update source fetch times
    for (const source of this.sources.values()) {
      source.lastFetchedAt = new Date();
      source.articleCount = Array.from(this.articles.values())
        .filter(a => source.categories.includes(a.category)).length;
    }

    this.logActivity('Data refreshed', `${this.articles.size} verified opportunities loaded`);
    this.saveToStorage();

    return newArticles;
  }

  // For backward compatibility with admin page
  simulateFetch(_sourceId?: string): Article[] {
    return this.refreshData();
  }

  // Fetch articles from verified RSS feeds
  async fetchRealData(): Promise<Article[]> {
    this.logActivity('Fetching from RSS feeds...');
    
    try {
      const rssArticles = await fetchAllFeeds();
      const newArticles: Article[] = [];
      
      for (const article of rssArticles) {
        const contentHash = hashString(article.title + article.url);
        
        if (!this.contentHashes.has(contentHash)) {
          this.articles.set(article.id, article);
          this.contentHashes.add(contentHash);
          newArticles.push(article);
        }
      }
      
      // Update source fetch times
      for (const source of this.sources.values()) {
        source.lastFetchedAt = new Date();
        source.articleCount = Array.from(this.articles.values())
          .filter(a => source.categories.includes(a.category)).length;
      }
      
      this.logActivity('RSS fetch complete', `${newArticles.length} new articles from RSS feeds`);
      this.saveToStorage();
      
      return newArticles;
    } catch (error) {
      console.error('RSS fetch error:', error);
      this.logActivity('RSS fetch failed', 'Some feeds may be temporarily unavailable');
      return [];
    }
  }

  // Clear all data and reset
  reset(): void {
    storage.remove('academichub_data');
    this.articles.clear();
    this.sources.clear();
    this.users.clear();
    this.notifications.clear();
    this.contentHashes.clear();
    this.activityLogs = [];
    this.initialized = false;
    this.initialize();
  }
}

// Singleton instance
export const dataStore = new DataStore();

