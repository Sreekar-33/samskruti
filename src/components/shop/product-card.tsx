'use client';

import { motion } from 'framer-motion';
import ScrollReveal from '@/components/animations/scroll-reveal';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import type { Product } from '@/components/shop/product-grid';

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { addItem, openCart } = useCart();

  function handleAddToCart() {
    addItem({
      id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0] || '',
      size: product.sizes[0]?.size || 'One Size',
      color: product.colors[0]?.name || 'Default',
      quantity: 1,
    });
    openCart();
  }

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(product.price);

  const formattedCompareAt = product.compareAtPrice
    ? new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(product.compareAtPrice)
    : null;

  return (
    <ScrollReveal direction="up" delay={index * 0.08} duration={0.6}>
      <motion.div
        className="group relative flex flex-col"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        {/* Image Area */}
        <motion.div
          className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gradient-to-br from-[#252525] via-[#1A1A1A] to-[#0F0F0F] border border-white/5 transition-all duration-500 group-hover:border-[#C9A84C]/40"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          {/* Gradient placeholder pattern */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
            <span className="relative z-10 font-serif text-lg text-white/10 tracking-[0.3em] uppercase select-none">
              {product.name}
            </span>
          </div>

          {/* Inner glow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[#C9A84C]/5 to-transparent pointer-events-none" />

          {/* Coming Soon Badge */}
          {product.comingSoon && (
            <div className="absolute top-3 left-3 z-20">
              <div className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#C9A84C]/30">
                <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C9A84C]">
                  Coming Soon
                </span>
              </div>
            </div>
          )}

          {/* Sale Badge */}
          {product.compareAtPrice && !product.comingSoon && (
            <div className="absolute top-3 right-3 z-20">
              <div className="px-3 py-1.5 rounded-full bg-[#6B1D2A]/80 backdrop-blur-md border border-[#6B1D2A]">
                <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-white">
                  Sale
                </span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          <div className="space-y-1">
            <h3 className="font-serif text-lg text-white leading-tight tracking-wide group-hover:text-[#C9A84C] transition-colors duration-300">
              {product.name}
            </h3>
            <p className="text-sm font-sans text-[#8A8A8A] capitalize">
              {product.type}
            </p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-sans font-semibold text-[#C9A84C]">
              {formattedPrice}
            </span>
            {formattedCompareAt && (
              <span className="text-sm font-sans text-[#8A8A8A] line-through">
                {formattedCompareAt}
              </span>
            )}
          </div>

          {/* Action Button */}
          <div className="pt-2">
            {product.comingSoon ? (
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs tracking-[0.15em]"
              >
                Notify Me
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                className="w-full text-xs tracking-[0.15em]"
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}
