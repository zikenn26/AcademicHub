import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Bookmark, 
  Bell, 
  Settings, 
  TrendingUp,
  Clock,
  Eye,
  Heart,
} from 'lucide-react';
import { Layout } from '../../components/layout/Layout';
import { ArticleCard } from '../../components/articles/ArticleCard';
import { Card, Badge } from '../../components/ui/index';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { dataStore } from '../../services/dataStore';
import type { Article } from '../../types';
import { classNames, formatRelativeTime } from '../../utils/helpers';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { path: '/dashboard/saved', label: 'Saved Articles', icon: Bookmark },
  { path: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { path: '/dashboard/settings', label: 'Settings', icon: Settings },
];

function DashboardSidebar() {
  const location = useLocation();
  const { unreadCount } = useNotifications();

  return (
    <aside className="w-64 flex-shrink-0 hidden lg:block">
      <nav className="space-y-1 sticky top-24">
        {NAV_ITEMS.map(item => {
          const isActive = item.exact 
            ? location.pathname === item.path 
            : location.pathname.startsWith(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={classNames(
                'flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all',
                isActive
                  ? 'bg-primary-500/10 text-primary-300 font-medium'
                  : 'text-surface-400 hover:text-white hover:bg-surface-800'
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
              {item.path === '/dashboard/notifications' && unreadCount > 0 && (
                <Badge variant="error" size="sm" className="ml-auto">
                  {unreadCount}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export function DashboardLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0">
            <Outlet />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export function DashboardOverview() {
  const { user } = useAuth();
  const [recommendedArticles, setRecommendedArticles] = useState<Article[]>([]);
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const timer = setTimeout(() => {
      // Get personalized recommendations based on user interests
      const interests = user.interests;
      const result = dataStore.getArticles({
        categories: interests.categories.length > 0 ? interests.categories : undefined,
        disciplines: interests.disciplines.length > 0 ? interests.disciplines : undefined,
        locations: interests.locations.length > 0 ? interests.locations : undefined,
      }, 'relevance', 1, 6);
      
      setRecommendedArticles(result.data);
      setSavedArticles(dataStore.getSavedArticles(user.id).slice(0, 3));
      setUpcomingDeadlines(dataStore.getUpcomingDeadlines(14, 5));
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [user]);

  if (!user) return null;

  const stats = [
    { label: 'Saved Articles', value: user.savedArticles.length, icon: Bookmark, color: 'text-primary-400' },
    { label: 'Profile Views', value: 142, icon: Eye, color: 'text-accent-400' },
    { label: 'Deadlines This Week', value: upcomingDeadlines.length, icon: Clock, color: 'text-warning-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-display font-bold text-white mb-2">
          Welcome back, {user.name.split(' ')[0]}!
        </h1>
        <p className="text-surface-400">
          Here's what's new in your academic world
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(stat => (
          <Card key={stat.label} className="flex items-center gap-4">
            <div className={classNames('p-3 rounded-xl bg-surface-700/50', stat.color)}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-surface-400">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Recommended */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-400" />
            <h2 className="text-lg font-semibold text-white">Recommended for You</h2>
          </div>
          <Link to="/search" className="text-sm text-primary-400 hover:text-primary-300">
            View all
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-48 bg-surface-800/50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : recommendedArticles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedArticles.slice(0, 3).map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <Card className="text-center py-8">
            <Heart className="w-8 h-8 text-surface-500 mx-auto mb-3" />
            <p className="text-surface-400">
              Set your interests in settings to get personalized recommendations
            </p>
            <Link to="/dashboard/settings" className="text-primary-400 text-sm mt-2 inline-block">
              Update interests
            </Link>
          </Card>
        )}
      </section>

      {/* Two columns */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Saved Articles */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-accent-400" />
              <h2 className="text-lg font-semibold text-white">Recently Saved</h2>
            </div>
            <Link to="/dashboard/saved" className="text-sm text-primary-400 hover:text-primary-300">
              View all
            </Link>
          </div>

          {savedArticles.length > 0 ? (
            <div className="space-y-3">
              {savedArticles.map(article => (
                <ArticleCard key={article.id} article={article} variant="compact" />
              ))}
            </div>
          ) : (
            <Card className="text-center py-8">
              <Bookmark className="w-8 h-8 text-surface-500 mx-auto mb-3" />
              <p className="text-surface-400">No saved articles yet</p>
              <Link to="/search" className="text-primary-400 text-sm mt-2 inline-block">
                Browse opportunities
              </Link>
            </Card>
          )}
        </section>

        {/* Upcoming Deadlines */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-warning-500" />
              <h2 className="text-lg font-semibold text-white">Upcoming Deadlines</h2>
            </div>
          </div>

          {upcomingDeadlines.length > 0 ? (
            <div className="space-y-3">
              {upcomingDeadlines.map(article => (
                <ArticleCard key={article.id} article={article} variant="compact" />
              ))}
            </div>
          ) : (
            <Card className="text-center py-8">
              <Clock className="w-8 h-8 text-surface-500 mx-auto mb-3" />
              <p className="text-surface-400">No upcoming deadlines</p>
            </Card>
          )}
        </section>
      </div>
    </div>
  );
}

