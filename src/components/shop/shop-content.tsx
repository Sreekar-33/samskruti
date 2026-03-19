'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import ScrollReveal from '@/components/animations/scroll-reveal';
import ProductFilters, { type Filters } from '@/components/shop/product-filters';
import ProductGrid, { type Product } from '@/components/shop/product-grid';

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function defaultFilters(category?: string | null): Filters {
  return {
    category: category === 'men' || category === 'women' ? category : 'all',
    types: [],
    priceRange: null,
    sort: 'newest',
  };
}

function buildQueryString(filters: Filters): string {
  const params = new URLSearchParams();

  if (filters.category !== 'all') params.set('category', filters.category);

  if (filters.types.length > 0) {
    filters.types.forEach((t) => params.append('type', t));
  }

  if (filters.sort !== 'newest') params.set('sort', filters.sort);

  // Price range is handled client-side via minPrice / maxPrice params
  if (filters.priceRange === 'under_1500') {
    params.set('maxPrice', '1499');
  } else if (filters.priceRange === '1500_3000') {
    params.set('minPrice', '1500');
    params.set('maxPrice', '3000');
  } else if (filters.priceRange === 'above_3000') {
    params.set('minPrice', '3001');
  }

  return params.toString();
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState<Filters>(() =>
    defaultFilters(searchParams.get('category')),
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  /* Fetch products whenever filters change */
  const fetchProducts = useCallback(async (f: Filters) => {
    setLoading(true);
    try {
      const qs = buildQueryString(f);
      const res = await fetch(`/api/products${qs ? `?${qs}` : ''}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setProducts(data.products ?? []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts(filters);
  }, [filters, fetchProducts]);

  /* Sync category from URL params on mount */
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat === 'men' || cat === 'women') {
      setFilters((prev) => ({ ...prev, category: cat }));
    }
  }, [searchParams]);

  /* Update URL when category changes */
  function handleFilterChange(next: Filters) {
    setFilters(next);

    // Keep URL in sync with category
    const url = new URL(window.location.href);
    if (next.category !== 'all') {
      url.searchParams.set('category', next.category);
    } else {
      url.searchParams.delete('category');
    }
    router.replace(url.pathname + url.search, { scroll: false });
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#C9A84C]/[0.02] blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up" duration={0.8}>
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.4em] text-[#C9A84C] mb-4">
              The Collection
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1} duration={0.8}>
            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl text-white tracking-tight leading-none">
              SHOP
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2} duration={0.8}>
            <p className="mt-6 text-lg font-sans text-[#8A8A8A] max-w-md mx-auto">
              Discover the collection — modern Indian fashion crafted with heritage and soul.
            </p>
          </ScrollReveal>

          {/* Decorative line */}
          <ScrollReveal direction="up" delay={0.3} duration={0.8}>
            <div className="mt-10 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]/50" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Shop Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Mobile Filters Toggle */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setFiltersOpen((prev) => !prev)}
            className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1A1A1A] text-[#F5F0E8] font-sans text-sm tracking-wide border border-white/5 hover:border-[#C9A84C]/30 transition-all duration-300"
          >
            <svg
              className="w-4 h-4 text-[#C9A84C]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
              />
            </svg>
            Filters
            {filtersOpen && (
              <svg
                className="w-4 h-4 ml-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            )}
            {!filtersOpen && (
              <svg
                className="w-4 h-4 ml-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>

          {/* Mobile Filters Panel */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <ProductFilters filters={filters} onChange={handleFilterChange} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Layout: Sidebar + Grid */}
        <div className="flex gap-8">
          {/* Sidebar Filters (desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <ProductFilters filters={filters} onChange={handleFilterChange} />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {/* Results count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm font-sans text-[#8A8A8A]">
                {loading ? (
                  <span className="inline-block w-32 h-4 rounded bg-[#1A1A1A] animate-pulse" />
                ) : (
                  <>
                    <span className="text-[#F5F0E8] font-medium">{products.length}</span>{' '}
                    {products.length === 1 ? 'product' : 'products'} found
                  </>
                )}
              </p>
            </div>

            <ProductGrid products={products} loading={loading} />
          </div>
        </div>
      </section>
    </main>
  );
}
