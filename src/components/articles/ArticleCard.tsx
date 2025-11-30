import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Calendar, 
  Bookmark, 
  BookmarkCheck, 
  ExternalLink,
  Building2,
  Clock,
  Eye,
  BadgeCheck,
} from 'lucide-react';
import type { Article } from '../../types';
import { CATEGORY_MAP } from '../../constants';
import { formatDate, getDeadlineStatus, truncateText, classNames } from '../../utils/helpers';
import { useAuth } from '../../contexts/AuthContext';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'featured';
}

export function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  const { isAuthenticated, toggleSavedArticle, isArticleSaved } = useAuth();
  const category = CATEGORY_MAP[article.category];
  const isSaved = isArticleSaved(article.id);
  const deadlineStatus = article.deadline ? getDeadlineStatus(article.deadline) : null;

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAuthenticated) {
      toggleSavedArticle(article.id);
    }
  };

  if (variant === 'compact') {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group flex items-start gap-3 p-3 rounded-xl bg-surface-800/50 hover:bg-surface-800 border border-surface-700/50 hover:border-surface-600 transition-all"
      >
        <div className={classNames(
          'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
          category.color
        )}>
          <span className="text-white text-lg font-bold">{category.label.charAt(0)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white text-sm group-hover:text-primary-300 transition-colors line-clamp-2">
            {article.title}
          </h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-surface-400">
            <span className="truncate">{article.organization}</span>
            {deadlineStatus && (
              <>
                <span>•</span>
                <span className={deadlineStatus.urgent ? 'text-error-400' : ''}>
                  {deadlineStatus.label}
                </span>
              </>
            )}
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link
        to={`/article/${article.id}`}
        className="group relative block rounded-2xl overflow-hidden bg-gradient-to-br from-surface-800 to-surface-900 border border-surface-700/50 hover:border-primary-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10"
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className={classNames(
              'px-3 py-1 rounded-full text-xs font-semibold text-white',
              category.color
            )}>
              {category.label}
            </div>
            {article.isVerified && (
              <div className="flex items-center gap-1 text-primary-400">
                <BadgeCheck className="w-4 h-4" />
                <span className="text-xs">Verified</span>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold text-white group-hover:text-primary-300 transition-colors mb-3 line-clamp-2">
            {article.title}
          </h3>

          {/* Summary */}
          <p className="text-surface-400 text-sm leading-relaxed mb-4 line-clamp-2">
            {truncateText(article.summary, 150)}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-surface-400">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              <span className="truncate max-w-[150px]">{article.organization}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>{article.country}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-surface-700/50">
            {deadlineStatus ? (
              <div className={classNames(
                'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
                deadlineStatus.color
              )}>
                <Clock className="w-3.5 h-3.5" />
                {deadlineStatus.label}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-surface-500">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(article.publishedAt)}
              </div>
            )}

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-xs text-surface-500">
                <Eye className="w-3.5 h-3.5" />
                {article.viewCount}
              </div>
              {isAuthenticated && (
                <button
                  onClick={handleSave}
                  className={classNames(
                    'p-1.5 rounded-lg transition-colors',
                    isSaved
                      ? 'text-accent-400 bg-accent-500/10'
                      : 'text-surface-400 hover:text-accent-400 hover:bg-surface-700'
                  )}
                >
                  {isSaved ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link
      to={`/article/${article.id}`}
      className="group block rounded-xl overflow-hidden bg-surface-800/50 hover:bg-surface-800 border border-surface-700/50 hover:border-surface-600 transition-all duration-200 hover:shadow-lg hover:shadow-surface-900/50"
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className={classNames(
            'px-2.5 py-1 rounded-lg text-xs font-semibold text-white',
            category.color
          )}>
            {category.label}
          </div>
          <div className="flex items-center gap-2">
            {article.isVerified && (
              <BadgeCheck className="w-4 h-4 text-primary-400" />
            )}
            {isAuthenticated && (
              <button
                onClick={handleSave}
                className={classNames(
                  'p-1 rounded transition-colors',
                  isSaved
                    ? 'text-accent-400'
                    : 'text-surface-500 hover:text-accent-400'
                )}
              >
                {isSaved ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-white group-hover:text-primary-300 transition-colors mb-2 line-clamp-2">
          {article.title}
        </h3>

        {/* Organization */}
        <div className="flex items-center gap-1.5 text-sm text-surface-400 mb-2">
          <Building2 className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{article.organization}</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-surface-400 mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span>{article.country}</span>
        </div>

        {/* Summary */}
        <p className="text-surface-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {truncateText(article.summary, 120)}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-surface-700/50">
          {deadlineStatus ? (
            <div className={classNames(
              'flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium',
              deadlineStatus.color
            )}>
              <Clock className="w-3 h-3" />
              {deadlineStatus.label}
            </div>
          ) : (
            <div className="text-xs text-surface-500">
              Posted {formatDate(article.publishedAt)}
            </div>
          )}

          <ExternalLink className="w-4 h-4 text-surface-500 group-hover:text-primary-400 transition-colors" />
        </div>
      </div>
    </Link>
  );
}

