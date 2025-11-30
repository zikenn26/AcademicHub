import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User } from '../types';
import { dataStore } from '../services/dataStore';
import { storage } from '../utils/helpers';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, name: string, password: string) => Promise<boolean>;
  updateProfile: (updates: Partial<User>) => void;
  toggleSavedArticle: (articleId: string) => boolean;
  isArticleSaved: (articleId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from storage on mount
  useEffect(() => {
    const savedUserId = storage.get<string | null>('academichub_user_id', null);
    if (savedUserId) {
      const storedUser = dataStore.getUserById(savedUserId);
      if (storedUser) {
        setUser(storedUser);
      }
    }
  }, []);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    // Mock authentication - just check if user exists
    const existingUser = dataStore.getUserByEmail(email);
    if (existingUser) {
      const updatedUser = dataStore.updateUser(existingUser.id, { lastLoginAt: new Date() });
      if (updatedUser) {
        setUser(updatedUser);
        storage.set('academichub_user_id', updatedUser.id);
        return true;
      }
    }
    
    // For demo purposes, allow login with demo credentials
    if (email === 'demo@academichub.com' || email === 'admin@academichub.com') {
      const demoUser = dataStore.getUserByEmail(email);
      if (demoUser) {
        setUser(demoUser);
        storage.set('academichub_user_id', demoUser.id);
        return true;
      }
    }
    
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    storage.remove('academichub_user_id');
  }, []);

  const register = useCallback(async (email: string, name: string, _password: string): Promise<boolean> => {
    // Check if user already exists
    const existingUser = dataStore.getUserByEmail(email);
    if (existingUser) {
      return false;
    }

    // Create new user (in a real app, this would go to a backend)
    const users = dataStore.getUsers();
    const newUser: User = {
      id: `user-${users.length + 1}`,
      email,
      name,
      role: 'user',
      interests: {
        categories: [],
        disciplines: [],
        locations: [],
      },
      savedArticles: [],
      notificationPreferences: {
        email: true,
        browser: true,
        frequency: 'daily',
        categories: ['phd', 'conference', 'scholarship'],
        deadlineReminders: true,
        deadlineReminderDays: 7,
      },
      createdAt: new Date(),
      lastLoginAt: new Date(),
    };

    // For demo, we'll just set the user directly
    setUser(newUser);
    storage.set('academichub_user_id', newUser.id);
    return true;
  }, []);

  const updateProfile = useCallback((updates: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = dataStore.updateUser(user.id, updates);
    if (updatedUser) {
      setUser(updatedUser);
    }
  }, [user]);

  const toggleSavedArticle = useCallback((articleId: string): boolean => {
    if (!user) return false;
    
    const isSaved = dataStore.toggleSavedArticle(user.id, articleId);
    const updatedUser = dataStore.getUserById(user.id);
    if (updatedUser) {
      setUser(updatedUser);
    }
    return isSaved;
  }, [user]);

  const isArticleSaved = useCallback((articleId: string): boolean => {
    if (!user) return false;
    return user.savedArticles.includes(articleId);
  }, [user]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    login,
    logout,
    register,
    updateProfile,
    toggleSavedArticle,
    isArticleSaved,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

