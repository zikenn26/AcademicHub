import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { ArticleGrid } from '../components/articles/ArticleGrid';
import { FilterSidebar, MobileFilterDrawer } from '../components/filters/FilterSidebar';
import { Pagination } from '../components/ui/Pagination';
import { SortDropdown } from '../components/ui/SortDropdown';
import { Badge } from '../components/ui/index';
import { dataStore } from '../services/dataStore';
import type { Article, ArticleFilters, SortOption, ArticleCategory, Discipline } from '../types';
import { CATEGORY_MAP, DISCIPLINE_MAP, ITEMS_PER_PAGE } from '../constants';
import { debounce } from '../utils/helpers';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [articles, setArticles] = useState<Article[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Parse URL params into filters
  const filters: ArticleFilters = useMemo(() => {
    const categories = searchParams.get('category')?.split(',').filter(Boolean) as ArticleCategory[] | undefined;
    const disciplines = searchParams.get('discipline')?.split(',').filter(Boolean) as Discipline[] | undefined;
    const locations = searchParams.get('location')?.split(',').filter(Boolean);
    
    return {
      search: searchParams.get('q') || undefined,
      categories: categories?.length ? categories : undefined,
      disciplines: disciplines?.length ? disciplines : undefined,
      locations: locations?.length ? locations : undefined,
      hasDeadline: searchParams.get('hasDeadline') === 'true' || undefined,
      isVerified: searchParams.get('verified') === 'true' || undefined,
      isFeatured: searchParams.get('featured') === 'true' || undefined,
    };
  }, [searchParams]);

  const sort = (searchParams.get('sort') as SortOption) || 'latest';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const [searchInput, setSearchInput] = useState(filters.search || '');

  // Fetch articles when filters change
  useEffect(() => {
    setLoading(true);
    
    // Simulate API delay
    const timer = setTimeout(() => {
      const result = dataStore.getArticles(filters, sort, page, ITEMS_PER_PAGE);
      setArticles(result.data);
      setTotalPages(result.totalPages);
      setTotalResults(result.total);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [filters, sort, page]);

  // Update URL params
  const updateParams = useCallback((updates: Record<string, string | undefined>) => {
    const newParams = new URLSearchParams(searchParams);
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });

    // Reset to page 1 when filters change (except when changing page)
    if (!updates.page) {
      newParams.delete('page');
    }

    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  // Debounced search
  const debouncedSearch = useMemo(
    () => debounce((value: string) => {
      updateParams({ q: value || undefined });
    }, 300),
    [updateParams]
  );

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    debouncedSearch(value);
  };

  const handleFiltersChange = (newFilters: ArticleFilters) => {
    updateParams({
      category: newFilters.categories?.join(',') || undefined,
      discipline: newFilters.disciplines?.join(',') || undefined,
      location: newFilters.locations?.join(',') || undefined,
      hasDeadline: newFilters.hasDeadline ? 'true' : undefined,
      verified: newFilters.isVerified ? 'true' : undefined,
    });
  };

  const handleSortChange = (newSort: SortOption) => {
    updateParams({ sort: newSort });
  };

  const handlePageChange = (newPage: number) => {
    updateParams({ page: newPage.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
    setSearchInput('');
  };

  const removeFilter = (type: string, value?: string) => {
    const newParams = new URLSearchParams(searchParams);
    
    if (type === 'search') {
      newParams.delete('q');
      setSearchInput('');
    } else if (type === 'category' && value) {
      const current = filters.categories?.filter(c => c !== value);
      if (current?.length) {
        newParams.set('category', current.join(','));
      } else {
        newParams.delete('category');
      }
    } else if (type === 'discipline' && value) {
      const current = filters.disciplines?.filter(d => d !== value);
      if (current?.length) {
        newParams.set('discipline', current.join(','));
      } else {
        newParams.delete('discipline');
      }
    } else if (type === 'location' && value) {
      const current = filters.locations?.filter(l => l !== value);
      if (current?.length) {
        newParams.set('location', current.join(','));
      } else {
        newParams.delete('location');
      }
    } else if (type === 'hasDeadline') {
      newParams.delete('hasDeadline');
    } else if (type === 'verified') {
      newParams.delete('verified');
    } else if (type === 'featured') {
      newParams.delete('featured');
    }

    newParams.delete('page');
    setSearchParams(newParams);
  };

  // Active filters for chips display
  const activeFilters: { type: string; label: string; value?: string }[] = [
    ...(filters.search ? [{ type: 'search', label: `"${filters.search}"` }] : []),
    ...(filters.categories?.map(c => ({ type: 'category', label: CATEGORY_MAP[c]?.label || c, value: c })) || []),
    ...(filters.disciplines?.map(d => ({ type: 'discipline', label: DISCIPLINE_MAP[d]?.label || d, value: d })) || []),
    ...(filters.locations?.map(l => ({ type: 'location', label: l, value: l })) || []),
    ...(filters.hasDeadline ? [{ type: 'hasDeadline', label: 'Has deadline' }] : []),
    ...(filters.isVerified ? [{ type: 'verified', label: 'Verified only' }] : []),
    ...(filters.isFeatured ? [{ type: 'featured', label: 'Featured' }] : []),
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            {filters.search ? `Search results for "${filters.search}"` : 'Browse Opportunities'}
          </h1>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by keyword, organization, or location..."
              className="w-full pl-12 pr-4 py-3 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
            />
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <FilterSidebar
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClear={clearFilters}
            className="hidden lg:block w-64 flex-shrink-0 sticky top-24 h-fit"
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-300 hover:text-white transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFilters.length > 0 && (
                    <span className="px-1.5 py-0.5 bg-primary-500 text-white text-xs font-medium rounded-full">
                      {activeFilters.length}
                    </span>
                  )}
                </button>

                {/* Results Count */}
                <p className="text-surface-400 text-sm">
                  {loading ? 'Loading...' : `${totalResults.toLocaleString()} results`}
                </p>
              </div>

              <SortDropdown value={sort} onChange={handleSortChange} />
            </div>

            {/* Active Filters */}
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-sm text-surface-400">Active filters:</span>
                {activeFilters.map((filter, index) => (
                  <button
                    key={`${filter.type}-${filter.value || index}`}
                    onClick={() => removeFilter(filter.type, filter.value)}
                    className="group flex items-center gap-1.5 px-3 py-1 bg-surface-800 border border-surface-700 rounded-full text-sm text-surface-300 hover:border-surface-600 transition-colors"
                  >
                    {filter.label}
                    <X className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                  </button>
                ))}
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Results */}
            <ArticleGrid 
              articles={articles} 
              loading={loading}
              emptyMessage={filters.search 
                ? `No results found for "${filters.search}"`
                : 'No opportunities match your filters'
              }
            />

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClear={clearFilters}
      />
    </Layout>
  );
}

