import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Search, Trash2 } from 'lucide-react';
import { ArticleGrid } from '../../components/articles/ArticleGrid';
import { Card, Button, EmptyState } from '../../components/ui/index';
import { useAuth } from '../../contexts/AuthContext';
import { dataStore } from '../../services/dataStore';
import type { Article } from '../../types';

export function SavedArticlesPage() {
  const { user, toggleSavedArticle } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const timer = setTimeout(() => {
      const saved = dataStore.getSavedArticles(user.id);
      setArticles(saved);
      setFilteredArticles(saved);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [user]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      setFilteredArticles(
        articles.filter(a =>
          a.title.toLowerCase().includes(query) ||
          a.organization.toLowerCase().includes(query) ||
          a.summary.toLowerCase().includes(query)
        )
      );
    } else {
      setFilteredArticles(articles);
    }
  }, [searchQuery, articles]);

  const handleRemoveAll = () => {
    if (!user) return;
    articles.forEach(article => toggleSavedArticle(article.id));
    setArticles([]);
    setFilteredArticles([]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            Saved Articles
          </h1>
          <p className="text-surface-400">
            {articles.length} saved {articles.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        {articles.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemoveAll}
            leftIcon={<Trash2 className="w-4 h-4" />}
            className="text-error-400 hover:text-error-300 hover:bg-error-500/10"
          >
            Remove All
          </Button>
        )}
      </div>

      {articles.length > 0 && (
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved articles..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
          />
        </div>
      )}

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-64 bg-surface-800/50 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="w-8 h-8" />}
          title="No saved articles"
          description="Save articles to quickly access them later. Click the bookmark icon on any article to save it."
          action={
            <Link to="/search">
              <Button>Browse Opportunities</Button>
            </Link>
          }
        />
      ) : filteredArticles.length === 0 ? (
        <Card className="text-center py-8">
          <p className="text-surface-400">No articles match your search</p>
        </Card>
      ) : (
        <ArticleGrid articles={filteredArticles} />
      )}
    </div>
  );
}

