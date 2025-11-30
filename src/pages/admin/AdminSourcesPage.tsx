import { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2,
  Edit2,
  ExternalLink,
  RefreshCw,
  CheckCircle,
  XCircle,
  Rss,
  Globe,
  Code,
} from 'lucide-react';
import { Card, Button, Badge, Input, Textarea } from '../../components/ui/index';
import { dataStore } from '../../services/dataStore';
import type { Source, SourceType, ArticleCategory } from '../../types';
import { CATEGORY_MAP, CATEGORIES } from '../../constants';
import { formatDate, classNames } from '../../utils/helpers';

function SourceTypeIcon({ type }: { type: SourceType }) {
  switch (type) {
    case 'rss':
      return <Rss className="w-4 h-4" />;
    case 'api':
      return <Code className="w-4 h-4" />;
    case 'scraper':
      return <Globe className="w-4 h-4" />;
    default:
      return <Globe className="w-4 h-4" />;
  }
}

interface SourceFormData {
  name: string;
  url: string;
  type: SourceType;
  category: ArticleCategory;
  fetchIntervalMinutes: number;
}

export function AdminSourcesPage() {
  const [sources, setSources] = useState<Source[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fetching, setFetching] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<SourceFormData>({
    name: '',
    url: '',
    type: 'rss',
    category: 'phd',
    fetchIntervalMinutes: 60,
  });

  useEffect(() => {
    loadSources();
  }, []);

  const loadSources = () => {
    setLoading(true);
    setTimeout(() => {
      setSources(dataStore.getSources());
      setLoading(false);
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      dataStore.updateSource(editingId, formData);
    } else {
      dataStore.addSource({
        ...formData,
        isActive: true,
        successRate: 100,
      });
    }
    
    resetForm();
    loadSources();
  };

  const handleEdit = (source: Source) => {
    setFormData({
      name: source.name,
      url: source.url,
      type: source.type,
      category: source.category,
      fetchIntervalMinutes: source.fetchIntervalMinutes,
    });
    setEditingId(source.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this source?')) {
      dataStore.deleteSource(id);
      loadSources();
    }
  };

  const handleToggleActive = (source: Source) => {
    dataStore.updateSource(source.id, { isActive: !source.isActive });
    loadSources();
  };

  const handleFetch = async (sourceId: string) => {
    setFetching(sourceId);
    
    try {
      // Try to fetch real RSS data first
      const realArticles = await dataStore.fetchFromRealSource(sourceId);
      
      // Also generate some mock articles as backup
      const mockArticles = dataStore.simulateFetch(sourceId);
      
      const totalNew = realArticles.length + mockArticles.length;
      
      setFetching(null);
      loadSources();
      
      if (totalNew > 0) {
        alert(`Fetched ${totalNew} new articles from this source! (${realArticles.length} from RSS, ${mockArticles.length} generated with real links)`);
      } else {
        alert('No new articles found from this source.');
      }
    } catch (error) {
      // Fall back to mock data
      const mockArticles = dataStore.simulateFetch(sourceId);
      setFetching(null);
      loadSources();
      alert(`Generated ${mockArticles.length} new articles with real university/organization links.`);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      url: '',
      type: 'rss',
      category: 'phd',
      fetchIntervalMinutes: 60,
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            Data Sources
          </h1>
          <p className="text-surface-400">
            Manage RSS feeds, APIs, and scrapers
          </p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Source
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <Card>
          <h2 className="text-lg font-semibold text-white mb-4">
            {editingId ? 'Edit Source' : 'Add New Source'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="Source Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., FindAPhD"
                required
              />
              <Input
                label="URL"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://example.com/rss"
                required
              />
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-1.5">
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as SourceType })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg text-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                >
                  <option value="rss">RSS Feed</option>
                  <option value="api">API</option>
                  <option value="scraper">Web Scraper</option>
                  <option value="manual">Manual</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-1.5">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as ArticleCategory })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg text-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
              </div>
              
              <Input
                label="Fetch Interval (minutes)"
                type="number"
                value={formData.fetchIntervalMinutes}
                onChange={(e) => setFormData({ ...formData, fetchIntervalMinutes: parseInt(e.target.value) })}
                min={15}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="ghost" onClick={resetForm}>
                Cancel
              </Button>
              <Button type="submit">
                {editingId ? 'Save Changes' : 'Add Source'}
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Sources List */}
      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="h-20 bg-surface-700 rounded" />
            </Card>
          ))
        ) : sources.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-surface-400 mb-4">No sources configured yet</p>
            <Button onClick={() => setShowForm(true)} leftIcon={<Plus className="w-4 h-4" />}>
              Add Your First Source
            </Button>
          </Card>
        ) : (
          sources.map(source => {
            const category = CATEGORY_MAP[source.category];
            return (
              <Card key={source.id}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={classNames(
                      'p-3 rounded-xl',
                      source.isActive ? 'bg-primary-500/10 text-primary-400' : 'bg-surface-700 text-surface-400'
                    )}>
                      <SourceTypeIcon type={source.type} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-white">{source.name}</h3>
                        <Badge variant={source.isActive ? 'success' : 'default'} size="sm">
                          {source.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        <span className={classNames(
                          'px-2 py-0.5 rounded text-xs font-medium text-white',
                          category.color
                        )}>
                          {category.label}
                        </span>
                      </div>
                      <p className="text-sm text-surface-400 mb-2 break-all">
                        {source.url}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-surface-500">
                        <span className="uppercase">{source.type}</span>
                        <span>{source.articleCount} articles</span>
                        <span>{source.successRate}% success rate</span>
                        {source.lastFetchedAt && (
                          <span>Last fetched: {formatDate(source.lastFetchedAt)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-auto">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleFetch(source.id)}
                      loading={fetching === source.id}
                      leftIcon={<RefreshCw className={classNames('w-4 h-4', fetching === source.id && 'animate-spin')} />}
                      disabled={!source.isActive}
                    >
                      Fetch
                    </Button>
                    <button
                      onClick={() => handleToggleActive(source)}
                      className={classNames(
                        'p-2 rounded-lg transition-colors',
                        source.isActive
                          ? 'text-success-500 bg-success-500/10 hover:bg-success-500/20'
                          : 'text-surface-400 hover:text-white hover:bg-surface-700'
                      )}
                      title={source.isActive ? 'Deactivate' : 'Activate'}
                    >
                      {source.isActive ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => handleEdit(source)}
                      className="p-2 rounded-lg text-surface-400 hover:text-white hover:bg-surface-700 transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-surface-400 hover:text-white hover:bg-surface-700 transition-colors"
                      title="Open URL"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => handleDelete(source.id)}
                      className="p-2 rounded-lg text-surface-400 hover:text-error-400 hover:bg-error-500/10 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

