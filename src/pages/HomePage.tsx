import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  ArrowRight, 
  GraduationCap, 
  Building2, 
  Users, 
  Award,
  Clock,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { ArticleCard } from '../components/articles/ArticleCard';
import { ArticleGrid } from '../components/articles/ArticleGrid';
import { dataStore } from '../services/dataStore';
import type { Article, ArticleCategory } from '../types';
import { CATEGORIES } from '../constants';
import { classNames } from '../utils/helpers';

const HERO_STATS = [
  { label: 'Active Opportunities', value: '5,000+' },
  { label: 'Universities', value: '500+' },
  { label: 'Countries', value: '50+' },
];

const QUICK_CATEGORIES: { id: ArticleCategory; icon: typeof GraduationCap; color: string }[] = [
  { id: 'phd', icon: GraduationCap, color: 'from-primary-500 to-cyan-600' },
  { id: 'faculty', icon: Building2, color: 'from-accent-500 to-orange-600' },
  { id: 'conference', icon: Users, color: 'from-teal-500 to-emerald-600' },
  { id: 'scholarship', icon: Award, color: 'from-emerald-500 to-green-600' },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredArticles, setFeaturedArticles] = useState<Article[]>([]);
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  const [upcomingDeadlines, setUpcomingDeadlines] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setFeaturedArticles(dataStore.getFeaturedArticles(6));
      setLatestArticles(dataStore.getArticles({}, 'latest', 1, 9).data);
      setUpcomingDeadlines(dataStore.getUpcomingDeadlines(14, 5));
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-900 via-surface-950 to-surface-900" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Discover 5,000+ opportunities worldwide</span>
            </div>

            {/* Heading */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up">
              Your Gateway to{' '}
              <span className="bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">
                Academic Excellence
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-surface-400 mb-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
              Find PhD positions, faculty jobs, conferences, scholarships, and grants from top universities worldwide — all in one place.
            </p>

            {/* Search Bar */}
            <form 
              onSubmit={handleSearch}
              className="max-w-2xl mx-auto mb-10 animate-slide-up"
              style={{ animationDelay: '200ms' }}
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for PhD positions, conferences, scholarships..."
                  className="w-full pl-12 pr-32 py-4 bg-surface-800/80 backdrop-blur border border-surface-700 rounded-2xl text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all text-lg"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-xl transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Quick Category Links */}
            <div className="flex flex-wrap justify-center gap-3 mb-12 animate-slide-up" style={{ animationDelay: '300ms' }}>
              {QUICK_CATEGORIES.map(({ id, icon: Icon, color }) => {
                const category = CATEGORIES.find(c => c.id === id);
                return (
                  <Link
                    key={id}
                    to={`/search?category=${id}`}
                    className="group flex items-center gap-2 px-4 py-2 bg-surface-800/50 hover:bg-surface-800 border border-surface-700/50 hover:border-surface-600 rounded-xl transition-all"
                  >
                    <div className={classNames('p-1.5 rounded-lg bg-gradient-to-br', color)}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-surface-300 group-hover:text-white transition-colors">
                      {category?.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 animate-slide-up" style={{ animationDelay: '400ms' }}>
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-surface-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 bg-surface-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-2">Featured Opportunities</h2>
              <p className="text-surface-400">Hand-picked positions from top institutions</p>
            </div>
            <Link
              to="/search?featured=true"
              className="hidden sm:flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors"
            >
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ArticleGrid 
            articles={featuredArticles} 
            loading={loading} 
            variant="featured"
            columns={3}
          />

          <Link
            to="/search?featured=true"
            className="sm:hidden flex items-center justify-center gap-2 mt-6 text-primary-400 hover:text-primary-300 font-medium transition-colors"
          >
            View all featured
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Latest + Deadlines Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Latest Articles */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary-500/10 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-primary-400" />
                  </div>
                  <h2 className="text-xl font-display font-bold text-white">Latest Opportunities</h2>
                </div>
                <Link
                  to="/search"
                  className="text-sm text-primary-400 hover:text-primary-300 font-medium transition-colors"
                >
                  See all
                </Link>
              </div>

              <ArticleGrid 
                articles={latestArticles} 
                loading={loading}
                columns={2}
              />
            </div>

            {/* Upcoming Deadlines */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent-500/10 rounded-lg">
                  <Clock className="w-5 h-5 text-accent-400" />
                </div>
                <h2 className="text-xl font-display font-bold text-white">Upcoming Deadlines</h2>
              </div>

              <div className="space-y-3">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="p-3 rounded-xl bg-surface-800/50 animate-pulse">
                      <div className="h-4 bg-surface-700 rounded w-3/4 mb-2" />
                      <div className="h-3 bg-surface-700 rounded w-1/2" />
                    </div>
                  ))
                ) : (
                  upcomingDeadlines.map((article) => (
                    <ArticleCard key={article.id} article={article} variant="compact" />
                  ))
                )}
              </div>

              {!loading && upcomingDeadlines.length === 0 && (
                <div className="text-center py-8 text-surface-400">
                  No upcoming deadlines
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-surface-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-display font-bold text-white mb-3">Browse by Category</h2>
            <p className="text-surface-400">Find the perfect opportunity for your academic journey</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((category, index) => (
              <Link
                key={category.id}
                to={`/search?category=${category.id}`}
                className="group p-5 bg-surface-800/50 hover:bg-surface-800 border border-surface-700/50 hover:border-surface-600 rounded-xl transition-all text-center animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={classNames(
                  'w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center text-white',
                  category.color
                )}>
                  <span className="text-xl font-bold">{category.label.charAt(0)}</span>
                </div>
                <h3 className="font-medium text-white group-hover:text-primary-300 transition-colors mb-1">
                  {category.label}
                </h3>
                <p className="text-xs text-surface-400">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-cyan-700 p-8 md:p-12 lg:p-16">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
            
            <div className="relative text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-white mb-4">
                Never Miss an Opportunity
              </h2>
              <p className="text-primary-100 mb-8 text-lg">
                Create an account to save opportunities, get personalized recommendations, and receive deadline reminders.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/register"
                  className="px-8 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-colors"
                >
                  Create Free Account
                </Link>
                <Link
                  to="/search"
                  className="px-8 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
                >
                  Browse Opportunities
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

