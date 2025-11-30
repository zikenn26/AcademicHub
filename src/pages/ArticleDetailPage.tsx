import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  MapPin, 
  Calendar, 
  Bookmark, 
  BookmarkCheck, 
  ExternalLink,
  Building2,
  Clock,
  Eye,
  BadgeCheck,
  DollarSign,
  Users,
  CheckCircle,
  Share2,
  Mail,
  Copy,
  Check,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { ArticleCard } from '../components/articles/ArticleCard';
import { Button, Badge, Card } from '../components/ui/index';
import { dataStore } from '../services/dataStore';
import { useAuth } from '../contexts/AuthContext';
import type { Article } from '../types';
import { CATEGORY_MAP, DISCIPLINE_MAP } from '../constants';
import { formatDate, getDeadlineStatus, classNames } from '../utils/helpers';

export function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, toggleSavedArticle, isArticleSaved } = useAuth();
  
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    
    // Simulate API delay
    const timer = setTimeout(() => {
      const found = dataStore.getArticleById(id);
      if (found) {
        setArticle(found);
        setRelatedArticles(dataStore.getRelatedArticles(id, 4));
      }
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [id]);

  const handleSave = () => {
    if (isAuthenticated && article) {
      toggleSavedArticle(article.id);
      // Refresh article to get updated saved count
      const updated = dataStore.getArticleById(article.id);
      if (updated) setArticle(updated);
    }
  };

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share && article) {
      try {
        await navigator.share({
          title: article.title,
          text: article.summary,
          url: window.location.href,
        });
      } catch {
        // User cancelled or share failed
      }
    } else {
      handleCopyLink();
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-surface-800 rounded w-24" />
            <div className="h-10 bg-surface-800 rounded w-3/4" />
            <div className="h-6 bg-surface-800 rounded w-1/2" />
            <div className="h-64 bg-surface-800 rounded-xl" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!article) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Article Not Found</h1>
          <p className="text-surface-400 mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/search')}>
            Browse Opportunities
          </Button>
        </div>
      </Layout>
    );
  }

  const category = CATEGORY_MAP[article.category];
  const isSaved = isArticleSaved(article.id);
  const deadlineStatus = article.deadline ? getDeadlineStatus(article.deadline) : null;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-surface-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={classNames(
                  'px-3 py-1 rounded-lg text-sm font-semibold text-white',
                  category.color
                )}>
                  {category.label}
                </span>
                {article.isVerified && (
                  <Badge variant="primary">
                    <BadgeCheck className="w-3.5 h-3.5 mr-1" />
                    Verified
                  </Badge>
                )}
                {article.isFeatured && (
                  <Badge variant="warning">Featured</Badge>
                )}
              </div>

              <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-surface-400">
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  <span>{article.organization}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  <span>{article.location}, {article.country}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  <span>{article.viewCount.toLocaleString()} views</span>
                </div>
              </div>
            </div>

            {/* Deadline Banner */}
            {deadlineStatus && (
              <div className={classNames(
                'flex items-center justify-between p-4 rounded-xl mb-6',
                deadlineStatus.urgent ? 'bg-error-500/10 border border-error-500/20' : 'bg-surface-800'
              )}>
                <div className="flex items-center gap-3">
                  <Clock className={classNames(
                    'w-5 h-5',
                    deadlineStatus.urgent ? 'text-error-400' : 'text-surface-400'
                  )} />
                  <div>
                    <p className="text-sm text-surface-400">Application Deadline</p>
                    <p className={classNames(
                      'font-semibold',
                      deadlineStatus.urgent ? 'text-error-400' : 'text-white'
                    )}>
                      {formatDate(article.deadline!)} • {deadlineStatus.label}
                    </p>
                  </div>
                </div>
                {deadlineStatus.urgent && (
                  <Badge variant="error">Urgent</Badge>
                )}
              </div>
            )}

            {/* Content */}
            <Card className="mb-6">
              <h2 className="text-lg font-semibold text-white mb-4">Description</h2>
              <div className="prose prose-invert prose-sm max-w-none">
                {article.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-surface-300 leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Card>

            {/* Eligibility */}
            {article.eligibility && article.eligibility.length > 0 && (
              <Card className="mb-6">
                <h2 className="text-lg font-semibold text-white mb-4">Eligibility Requirements</h2>
                <ul className="space-y-2">
                  {article.eligibility.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-surface-300">
                      <CheckCircle className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Benefits */}
            {article.benefits && article.benefits.length > 0 && (
              <Card className="mb-6">
                <h2 className="text-lg font-semibold text-white mb-4">Benefits</h2>
                <ul className="space-y-2">
                  {article.benefits.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-surface-300">
                      <CheckCircle className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Application Process */}
            {article.applicationProcess && (
              <Card className="mb-6">
                <h2 className="text-lg font-semibold text-white mb-4">How to Apply</h2>
                <p className="text-surface-300">{article.applicationProcess}</p>
              </Card>
            )}

            {/* Disciplines */}
            <Card>
              <h2 className="text-lg font-semibold text-white mb-4">Related Disciplines</h2>
              <div className="flex flex-wrap gap-2">
                {article.disciplines.map(d => (
                  <Link
                    key={d}
                    to={`/search?discipline=${d}`}
                    className="px-3 py-1.5 bg-surface-700 hover:bg-surface-600 text-surface-300 rounded-lg text-sm transition-colors"
                  >
                    {DISCIPLINE_MAP[d]?.label || d}
                  </Link>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Actions Card */}
              <Card>
                <div className="space-y-4">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors"
                  >
                    Apply Now
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <div className="flex gap-2">
                    {isAuthenticated ? (
                      <Button
                        variant={isSaved ? 'secondary' : 'ghost'}
                        onClick={handleSave}
                        className="flex-1"
                        leftIcon={isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      >
                        {isSaved ? 'Saved' : 'Save'}
                      </Button>
                    ) : (
                      <Link to="/login" className="flex-1">
                        <Button variant="ghost" className="w-full" leftIcon={<Bookmark className="w-4 h-4" />}>
                          Save
                        </Button>
                      </Link>
                    )}
                    
                    <Button variant="ghost" onClick={handleShare} leftIcon={copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}>
                      {copied ? 'Copied!' : 'Share'}
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Quick Info */}
              <Card>
                <h3 className="font-semibold text-white mb-4">Quick Info</h3>
                <div className="space-y-4">
                  {article.salary && (
                    <div className="flex items-start gap-3">
                      <DollarSign className="w-5 h-5 text-success-500 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-surface-400">Salary</p>
                        <p className="text-white">{article.salary}</p>
                      </div>
                    </div>
                  )}
                  {article.funding && (
                    <div className="flex items-start gap-3">
                      <DollarSign className="w-5 h-5 text-success-500 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-surface-400">Funding</p>
                        <p className="text-white">{article.funding}</p>
                      </div>
                    </div>
                  )}
                  {article.startDate && (
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-primary-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-surface-400">Start Date</p>
                        <p className="text-white">{formatDate(article.startDate)}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-surface-400 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-surface-400">Posted</p>
                      <p className="text-white">{formatDate(article.publishedAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-surface-400 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-surface-400">Saved by</p>
                      <p className="text-white">{article.savedCount} users</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Contact */}
              {article.contactEmail && (
                <Card>
                  <h3 className="font-semibold text-white mb-4">Contact</h3>
                  <a
                    href={`mailto:${article.contactEmail}`}
                    className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {article.contactEmail}
                  </a>
                </Card>
              )}
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-display font-bold text-white mb-6">Related Opportunities</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedArticles.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}

