import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter,
  Eye,
  Trash2,
  BadgeCheck,
  Star,
  ExternalLink,
  MoreVertical,
} from 'lucide-react';
import { Card, Button, Badge, Input } from '../../components/ui/index';
import { Pagination } from '../../components/ui/Pagination';
import { dataStore } from '../../services/dataStore';
import type { Article } from '../../types';
import { CATEGORY_MAP, ITEMS_PER_PAGE } from '../../constants';
import { formatDate, classNames, truncateText } from '../../utils/helpers';

export function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticles, setSelectedArticles] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadArticles();
  }, [page, searchQuery]);

  const loadArticles = () => {
    setLoading(true);
    setTimeout(() => {
      const result = dataStore.getArticles(
        { search: searchQuery || undefined },
        'latest',
        page,
        ITEMS_PER_PAGE
      );
      setArticles(result.data);
      setTotalPages(result.totalPages);
      setLoading(false);
    }, 300);
  };

  const handleToggleVerified = (article: Article) => {
    dataStore.updateArticle(article.id, { isVerified: !article.isVerified });
    loadArticles();
  };

  const handleToggleFeatured = (article: Article) => {
    dataStore.updateArticle(article.id, { isFeatured: !article.isFeatured });
    loadArticles();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this article?')) {
      dataStore.deleteArticle(id);
      loadArticles();
    }
  };

  const handleBulkDelete = () => {
    if (selectedArticles.size === 0) return;
    if (confirm(`Delete ${selectedArticles.size} selected articles?`)) {
      selectedArticles.forEach(id => dataStore.deleteArticle(id));
      setSelectedArticles(new Set());
      loadArticles();
    }
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedArticles);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedArticles(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedArticles.size === articles.length) {
      setSelectedArticles(new Set());
    } else {
      setSelectedArticles(new Set(articles.map(a => a.id)));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            Articles
          </h1>
          <p className="text-surface-400">
            Manage all articles in the platform
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search articles..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>

        {selectedArticles.size > 0 && (
          <Button
            variant="danger"
            onClick={handleBulkDelete}
            leftIcon={<Trash2 className="w-4 h-4" />}
          >
            Delete ({selectedArticles.size})
          </Button>
        )}
      </div>

      {/* Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface-700/50 border-b border-surface-700">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedArticles.size === articles.length && articles.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded bg-surface-700 border-surface-600 text-primary-500"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-surface-400 uppercase">
                  Article
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-surface-400 uppercase">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-surface-400 uppercase">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-surface-400 uppercase">
                  Stats
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-surface-400 uppercase">
                  Date
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-surface-400 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-700/50">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={7} className="px-4 py-4">
                      <div className="h-6 bg-surface-700 rounded animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : articles.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-surface-400">
                    No articles found
                  </td>
                </tr>
              ) : (
                articles.map(article => {
                  const category = CATEGORY_MAP[article.category];
                  return (
                    <tr key={article.id} className="hover:bg-surface-800/50">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedArticles.has(article.id)}
                          onChange={() => toggleSelect(article.id)}
                          className="w-4 h-4 rounded bg-surface-700 border-surface-600 text-primary-500"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="max-w-xs">
                          <Link
                            to={`/article/${article.id}`}
                            className="font-medium text-white hover:text-primary-300 transition-colors line-clamp-1"
                          >
                            {truncateText(article.title, 50)}
                          </Link>
                          <p className="text-sm text-surface-400 truncate">
                            {article.organization}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={classNames(
                          'px-2 py-1 rounded text-xs font-medium text-white',
                          category.color
                        )}>
                          {category.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {article.isVerified && (
                            <Badge variant="primary" size="sm">
                              <BadgeCheck className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                          {article.isFeatured && (
                            <Badge variant="warning" size="sm">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          {!article.isVerified && !article.isFeatured && (
                            <span className="text-surface-500 text-sm">—</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3 text-sm text-surface-400">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" />
                            {article.viewCount}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-surface-400">
                        {formatDate(article.publishedAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleToggleVerified(article)}
                            className={classNames(
                              'p-2 rounded-lg transition-colors',
                              article.isVerified
                                ? 'text-primary-400 bg-primary-500/10'
                                : 'text-surface-400 hover:text-white hover:bg-surface-700'
                            )}
                            title={article.isVerified ? 'Remove verification' : 'Mark as verified'}
                          >
                            <BadgeCheck className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleToggleFeatured(article)}
                            className={classNames(
                              'p-2 rounded-lg transition-colors',
                              article.isFeatured
                                ? 'text-accent-400 bg-accent-500/10'
                                : 'text-surface-400 hover:text-white hover:bg-surface-700'
                            )}
                            title={article.isFeatured ? 'Remove from featured' : 'Mark as featured'}
                          >
                            <Star className="w-4 h-4" />
                          </button>
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-surface-400 hover:text-white hover:bg-surface-700 transition-colors"
                            title="Open original"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleDelete(article.id)}
                            className="p-2 rounded-lg text-surface-400 hover:text-error-400 hover:bg-error-500/10 transition-colors"
                            title="Delete article"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}

