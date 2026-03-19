'use client';

import ProductCard from '@/components/shop/product-card';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: 'men' | 'women';
  type: string;
  images: string[];
  sizes: { size: string; stock: number }[];
  colors: { name: string; hex: string; images: string[] }[];
  featured: boolean;
  comingSoon: boolean;
}

interface ProductGridProps {
  products: Product[];
  loading: boolean;
}

/* ------------------------------------------------------------------ */
/*  Skeleton Card                                                      */
/* ------------------------------------------------------------------ */

function SkeletonCard() {
  return (
    <div className="flex flex-col animate-pulse">
      {/* Image placeholder */}
      <div className="aspect-[3/4] rounded-lg bg-[#252525]">
        <div className="h-full w-full rounded-lg bg-gradient-to-br from-[#252525] via-[#1F1F1F] to-[#252525]" />
      </div>
      {/* Text placeholders */}
      <div className="mt-4 space-y-2">
        <div className="h-5 w-3/4 rounded bg-[#252525]" />
        <div className="h-3 w-1/3 rounded bg-[#1A1A1A]" />
        <div className="h-5 w-1/4 rounded bg-[#252525]" />
        <div className="mt-2 h-9 w-full rounded bg-[#1A1A1A]" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ProductGrid({ products, loading }: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-6">
        <div className="w-16 h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-6">
          <svg
            className="w-7 h-7 text-[#8A8A8A]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
        </div>
        <h3 className="font-serif text-xl text-white mb-2">No products found</h3>
        <p className="text-sm font-sans text-[#8A8A8A] text-center max-w-xs">
          Try adjusting your filters or check back later for new arrivals.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, index) => (
        <ProductCard key={product._id} product={product} index={index} />
      ))}
    </div>
  );
}
