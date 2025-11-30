import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, ArrowUpDown } from 'lucide-react';
import type { SortOption } from '../../types';
import { classNames } from '../../utils/helpers';

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'latest', label: 'Latest' },
  { value: 'deadline', label: 'Deadline' },
  { value: 'relevance', label: 'Relevance' },
  { value: 'popular', label: 'Most Popular' },
];

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = SORT_OPTIONS.find(o => o.value === value);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-sm text-surface-300 hover:text-white hover:border-surface-600 transition-colors"
      >
        <ArrowUpDown className="w-4 h-4" />
        <span>{selectedOption?.label}</span>
        <ChevronDown className={classNames(
          'w-4 h-4 transition-transform',
          isOpen && 'rotate-180'
        )} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-surface-800 border border-surface-700 rounded-xl shadow-xl z-20 py-1 animate-slide-down">
          {SORT_OPTIONS.map(option => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={classNames(
                'flex items-center justify-between w-full px-4 py-2 text-sm transition-colors',
                option.value === value
                  ? 'text-primary-300 bg-primary-500/10'
                  : 'text-surface-300 hover:text-white hover:bg-surface-700'
              )}
            >
              {option.label}
              {option.value === value && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

