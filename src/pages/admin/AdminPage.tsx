import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Database,
  Users,
  Activity,
  TrendingUp,
  RefreshCw,
  RotateCcw,
  Rss,
} from 'lucide-react';
import { Layout } from '../../components/layout/Layout';
import { Card, Button } from '../../components/ui/index';
import { useAuth } from '../../contexts/AuthContext';
import { dataStore } from '../../services/dataStore';
import type { DashboardStats, ArticleCategory } from '../../types';
import { CATEGORY_MAP } from '../../constants';
import { classNames, formatRelativeTime } from '../../utils/helpers';

const NAV_ITEMS = [
  { path: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { path: '/admin/articles', label: 'Articles', icon: FileText },
  { path: '/admin/sources', label: 'Sources', icon: Database },
];

function AdminSidebar() {
  const location = useLocation();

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
                  ? 'bg-accent-500/10 text-accent-300 font-medium'
                  : 'text-surface-400 hover:text-white hover:bg-surface-800'
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export function AdminLayout() {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <AdminSidebar />
          <div className="flex-1 min-w-0">
            <Outlet />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export function AdminOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetching, setFetching] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    setLoading(true);
    setTimeout(() => {
      setStats(dataStore.getDashboardStats());
      setLoading(false);
    }, 300);
  };

  const handleFetch = async () => {
    setFetching(true);
    
    try {
      // Fetch from all verified RSS feeds
      const realArticles = await dataStore.fetchRealData();
      
      setFetching(false);
      loadStats();
      
      if (realArticles.length > 0) {
        alert(`✓ Fetched ${realArticles.length} new articles from RSS feeds!\n\nSources include: IndiaBioscience, CareerIndia, Conference Alerts, Economic Times, FindAPhD, Nature Careers, and more.`);
      } else {
        alert('No new articles found. All sources are up to date or RSS feeds may be temporarily unavailable.');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setFetching(false);
      loadStats();
      alert('Some RSS feeds may be temporarily unavailable. Please try again later.');
    }
  };

  const handleReset = () => {
    if (confirm('This will reset all data and reload with fresh articles. All articles will have links to real academic websites. Continue?')) {
      setResetting(true);
      dataStore.reset();
      setTimeout(() => {
        loadStats();
        setResetting(false);
        alert('Data reset complete! All articles now link to real academic institution websites.');
      }, 500);
    }
  };

  if (loading || !stats) {
    return (
      <div className="space-y-6">
        <div className="h-10 bg-surface-800 rounded w-48 animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 bg-surface-800 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Articles', value: stats.totalArticles, icon: FileText, color: 'text-primary-400' },
    { label: 'Active Sources', value: stats.activeSourcesCount, icon: Database, color: 'text-success-500' },
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-accent-400' },
    { label: 'Today\'s Articles', value: stats.articlesToday, icon: TrendingUp, color: 'text-cyan-400' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            Admin Dashboard
          </h1>
          <p className="text-surface-400">
            Monitor and manage your platform
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={handleReset}
            loading={resetting}
            leftIcon={<RotateCcw className={classNames('w-4 h-4', resetting && 'animate-spin')} />}
          >
            Reset Data
          </Button>
          <Button
            onClick={handleFetch}
            loading={fetching}
            leftIcon={<RefreshCw className={classNames('w-4 h-4', fetching && 'animate-spin')} />}
          >
            Refresh Data
          </Button>
        </div>
      </div>

      {/* Info about verified RSS feeds */}
      <Card className="bg-success-500/10 border-success-500/20">
        <div className="flex items-start gap-3">
          <Rss className="w-5 h-5 text-success-400 mt-0.5" />
          <div>
            <h3 className="font-medium text-white">✓ Verified RSS Feeds & Data Sources</h3>
            <p className="text-sm text-surface-400 mt-1">
              <strong>India:</strong> IndiaBioscience Jobs • CareerIndia Scholarships • Conference Alerts India • 
              Economic Times Education • Government Services Portal • State Scholarship Portals
            </p>
            <p className="text-sm text-surface-400 mt-1">
              <strong>International:</strong> FindAPhD • Jobs.ac.uk • Nature Careers • Times Higher Education • 
              EURAXESS • WikiCFP • Scholarship Positions • NSF • NIH
            </p>
            <p className="text-xs text-surface-500 mt-2">
              Click "Refresh Data" to fetch latest opportunities from all RSS feeds.
            </p>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map(stat => (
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

      {/* Category Breakdown */}
      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">Articles by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(stats.categoryBreakdown).map(([category, count]) => {
            const info = CATEGORY_MAP[category as ArticleCategory];
            if (!info) return null;
            return (
              <div key={category} className="text-center p-4 bg-surface-700/50 rounded-xl">
                <div className={classNames('w-10 h-10 rounded-lg mx-auto mb-2 flex items-center justify-center text-white', info.color)}>
                  <span className="font-bold">{info.label.charAt(0)}</span>
                </div>
                <p className="text-xl font-bold text-white">{count}</p>
                <p className="text-xs text-surface-400">{info.label}</p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
        {stats.recentActivity.length > 0 ? (
          <div className="space-y-3">
            {stats.recentActivity.map(log => (
              <div key={log.id} className="flex items-start gap-3 p-3 bg-surface-700/50 rounded-lg">
                <Activity className="w-4 h-4 text-primary-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-white text-sm">{log.action}</p>
                  {log.details && (
                    <p className="text-surface-400 text-xs mt-0.5">{log.details}</p>
                  )}
                </div>
                <span className="text-xs text-surface-500">
                  {formatRelativeTime(log.timestamp)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-surface-400 text-center py-8">No recent activity</p>
        )}
      </Card>
    </div>
  );
}

