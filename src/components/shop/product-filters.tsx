'use client';

import { Button } from '@/components/ui/button';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface Filters {
  category: 'all' | 'men' | 'women';
  types: string[];
  priceRange: string | null;
  sort: string;
}

interface ProductFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const CATEGORIES: { label: string; value: Filters['category'] }[] = [
  { label: 'All', value: 'all' },
  { label: 'Men', value: 'men' },
  { label: 'Women', value: 'women' },
];

const TYPES = [
  { label: 'Top', value: 'top' },
  { label: 'Kurta', value: 'kurta' },
  { label: 'Shirt', value: 'shirt' },
  { label: 'Pant', value: 'pant' },
  { label: 'T-Shirt', value: 'tshirt' },
  { label: 'Hoodie', value: 'hoodie' },
];

const PRICE_RANGES = [
  { label: 'Under \u20B91,500', value: 'under_1500' },
  { label: '\u20B91,500 - \u20B93,000', value: '1500_3000' },
  { label: 'Above \u20B93,000', value: 'above_3000' },
];

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low - High', value: 'price_asc' },
  { label: 'Price: High - Low', value: 'price_desc' },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.types.length > 0 ||
    filters.priceRange !== null ||
    filters.sort !== 'newest';

  function toggleType(type: string) {
    const next = filters.types.includes(type)
      ? filters.types.filter((t) => t !== type)
      : [...filters.types, type];
    onChange({ ...filters, types: next });
  }

  function clearAll() {
    onChange({
      category: 'all',
      types: [],
      priceRange: null,
      sort: 'newest',
    });
  }

  return (
    <div className="bg-[#1A1A1A] rounded-lg p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-lg text-white tracking-wide">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-[#8A8A8A] hover:text-[#C9A84C] transition-colors uppercase tracking-wider"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10" />

      {/* Category */}
      <div className="space-y-3">
        <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-[#8A8A8A]">
          Category
        </h4>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(({ label, value }) => {
            const isActive = filters.category === value;
            return (
              <button
                key={value}
                onClick={() => onChange({ ...filters, category: value })}
                className={`px-4 py-2 rounded text-sm font-sans tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'bg-[#C9A84C] text-[#0A0A0A] font-semibold'
                    : 'bg-[#252525] text-[#F5F0E8] hover:bg-[#333] hover:text-[#C9A84C]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10" />

      {/* Type */}
      <div className="space-y-3">
        <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-[#8A8A8A]">
          Type
        </h4>
        <div className="space-y-2">
          {TYPES.map(({ label, value }) => {
            const isActive = filters.types.includes(value);
            return (
              <label
                key={value}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'bg-[#C9A84C] border-[#C9A84C]'
                      : 'border-[#555] group-hover:border-[#C9A84C]/60'
                  }`}
                >
                  {isActive && (
                    <svg
                      className="w-2.5 h-2.5 text-[#0A0A0A]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={() => toggleType(value)}
                  className="sr-only"
                />
                <span
                  className={`text-sm font-sans transition-colors duration-300 ${
                    isActive
                      ? 'text-[#C9A84C]'
                      : 'text-[#F5F0E8] group-hover:text-[#C9A84C]/80'
                  }`}
                >
                  {label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10" />

      {/* Price Range */}
      <div className="space-y-3">
        <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-[#8A8A8A]">
          Price Range
        </h4>
        <div className="space-y-2">
          {PRICE_RANGES.map(({ label, value }) => {
            const isActive = filters.priceRange === value;
            return (
              <button
                key={value}
                onClick={() =>
                  onChange({
                    ...filters,
                    priceRange: isActive ? null : value,
                  })
                }
                className={`block w-full text-left px-3 py-2 rounded text-sm font-sans transition-all duration-300 ${
                  isActive
                    ? 'bg-[#C9A84C]/15 text-[#C9A84C] border border-[#C9A84C]/30'
                    : 'text-[#F5F0E8] hover:bg-[#252525] hover:text-[#C9A84C]/80 border border-transparent'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10" />

      {/* Sort By */}
      <div className="space-y-3">
        <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-[#8A8A8A]">
          Sort By
        </h4>
        <div className="space-y-2">
          {SORT_OPTIONS.map(({ label, value }) => {
            const isActive = filters.sort === value;
            return (
              <button
                key={value}
                onClick={() => onChange({ ...filters, sort: value })}
                className={`block w-full text-left px-3 py-2 rounded text-sm font-sans transition-all duration-300 ${
                  isActive
                    ? 'bg-[#C9A84C]/15 text-[#C9A84C] border border-[#C9A84C]/30'
                    : 'text-[#F5F0E8] hover:bg-[#252525] hover:text-[#C9A84C]/80 border border-transparent'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear All Button (bottom) */}
      {hasActiveFilters && (
        <>
          <div className="h-px bg-white/10" />
          <Button variant="outline" size="sm" className="w-full" onClick={clearAll}>
            Clear All Filters
          </Button>
        </>
      )}
    </div>
  );
}
