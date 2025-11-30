import { useState } from 'react';
import { ChevronDown, X, Filter } from 'lucide-react';
import type { ArticleCategory, Discipline, ArticleFilters } from '../../types';
import { CATEGORIES, DISCIPLINES, LOCATIONS } from '../../constants';
import { classNames } from '../../utils/helpers';

interface FilterSidebarProps {
  filters: ArticleFilters;
  onFiltersChange: (filters: ArticleFilters) => void;
  onClear: () => void;
  className?: string;
}

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-surface-700/50 pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2 text-left"
      >
        <span className="font-medium text-white text-sm">{title}</span>
        <ChevronDown
          className={classNames(
            'w-4 h-4 text-surface-400 transition-transform',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      {isOpen && <div className="mt-2">{children}</div>}
    </div>
  );
}

interface CheckboxItemProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  count?: number;
}

function CheckboxItem({ label, checked, onChange, count }: CheckboxItemProps) {
  return (
    <label className="flex items-center gap-2 py-1.5 cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={classNames(
            'w-4 h-4 rounded border transition-all',
            checked
              ? 'bg-primary-500 border-primary-500'
              : 'border-surface-600 group-hover:border-surface-500'
          )}
        >
          {checked && (
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <span className="text-sm text-surface-300 group-hover:text-white transition-colors flex-1">
        {label}
      </span>
      {count !== undefined && (
        <span className="text-xs text-surface-500">{count}</span>
      )}
    </label>
  );
}

export function FilterSidebar({ filters, onFiltersChange, onClear, className }: FilterSidebarProps) {
  const activeFiltersCount = [
    filters.categories?.length || 0,
    filters.disciplines?.length || 0,
    filters.locations?.length || 0,
    filters.hasDeadline ? 1 : 0,
    filters.isVerified ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const handleCategoryChange = (category: ArticleCategory, checked: boolean) => {
    const current = filters.categories || [];
    const updated = checked
      ? [...current, category]
      : current.filter(c => c !== category);
    onFiltersChange({ ...filters, categories: updated.length > 0 ? updated : undefined });
  };

  const handleDisciplineChange = (discipline: Discipline, checked: boolean) => {
    const current = filters.disciplines || [];
    const updated = checked
      ? [...current, discipline]
      : current.filter(d => d !== discipline);
    onFiltersChange({ ...filters, disciplines: updated.length > 0 ? updated : undefined });
  };

  const handleLocationChange = (location: string, checked: boolean) => {
    const current = filters.locations || [];
    const updated = checked
      ? [...current, location]
      : current.filter(l => l !== location);
    onFiltersChange({ ...filters, locations: updated.length > 0 ? updated : undefined });
  };

  return (
    <aside className={classNames('bg-surface-800/50 rounded-xl border border-surface-700/50 p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary-400" />
          <h2 className="font-semibold text-white">Filters</h2>
          {activeFiltersCount > 0 && (
            <span className="px-2 py-0.5 bg-primary-500/20 text-primary-300 text-xs font-medium rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={onClear}
            className="text-xs text-surface-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      <FilterSection title="Category">
        <div className="space-y-0.5 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          {CATEGORIES.map(category => (
            <CheckboxItem
              key={category.id}
              label={category.label}
              checked={filters.categories?.includes(category.id) || false}
              onChange={(checked) => handleCategoryChange(category.id, checked)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Discipline" defaultOpen={false}>
        <div className="space-y-0.5 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          {DISCIPLINES.map(discipline => (
            <CheckboxItem
              key={discipline.id}
              label={discipline.label}
              checked={filters.disciplines?.includes(discipline.id) || false}
              onChange={(checked) => handleDisciplineChange(discipline.id, checked)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Country / Location" defaultOpen={true}>
        <div className="space-y-0.5 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          {LOCATIONS.map(location => (
            <CheckboxItem
              key={location}
              label={location}
              checked={filters.locations?.includes(location) || false}
              onChange={(checked) => handleLocationChange(location, checked)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Other Filters" defaultOpen={false}>
        <div className="space-y-0.5">
          <CheckboxItem
            label="Has deadline"
            checked={filters.hasDeadline || false}
            onChange={(checked) => onFiltersChange({ ...filters, hasDeadline: checked || undefined })}
          />
          <CheckboxItem
            label="Verified only"
            checked={filters.isVerified || false}
            onChange={(checked) => onFiltersChange({ ...filters, isVerified: checked || undefined })}
          />
        </div>
      </FilterSection>
    </aside>
  );
}

// Mobile filter drawer
interface MobileFilterDrawerProps extends FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileFilterDrawer({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange, 
  onClear 
}: MobileFilterDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-80 max-w-full bg-surface-900 z-50 lg:hidden overflow-y-auto animate-slide-up">
        <div className="sticky top-0 bg-surface-900 p-4 border-b border-surface-700 flex items-center justify-between">
          <h2 className="font-semibold text-white">Filters</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-surface-400 hover:text-white hover:bg-surface-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4">
          <FilterSidebar
            filters={filters}
            onFiltersChange={onFiltersChange}
            onClear={onClear}
            className="bg-transparent border-0 p-0"
          />
        </div>
        <div className="sticky bottom-0 bg-surface-900 p-4 border-t border-surface-700">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-lg transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
}

