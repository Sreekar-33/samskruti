'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { SizeGuide } from '@/components/product/size-guide';
import ScrollReveal from '@/components/animations/scroll-reveal';
import { useCart, type CartItem } from '@/lib/cart-context';
import { formatPrice, cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface ProductSize {
  size: string;
  stock: number;
}

interface ProductColor {
  name: string;
  hex: string;
  images: string[];
}

export interface SerializedProduct {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: 'men' | 'women';
  type: string;
  images: string[];
  sizes: ProductSize[];
  colors: ProductColor[];
  featured: boolean;
  comingSoon: boolean;
}

interface ProductDetailProps {
  product: SerializedProduct;
}

/* ------------------------------------------------------------------ */
/*  Placeholder related products                                       */
/* ------------------------------------------------------------------ */

const relatedProducts = [
  {
    slug: 'heritage-kurta',
    name: 'Heritage Embroidered Kurta',
    price: 4999,
    image: '/images/placeholder-1.jpg',
  },
  {
    slug: 'silk-drape-top',
    name: 'Silk Drape Top',
    price: 3499,
    image: '/images/placeholder-2.jpg',
  },
  {
    slug: 'brocade-blazer',
    name: 'Brocade Structured Blazer',
    price: 7999,
    image: '/images/placeholder-3.jpg',
  },
  {
    slug: 'chanderi-shirt',
    name: 'Chanderi Cotton Shirt',
    price: 2999,
    image: '/images/placeholder-4.jpg',
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ProductDetail({ product }: ProductDetailProps) {
  const { addItem, openCart } = useCart();

  /* --- Image gallery state --- */
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const images = useMemo(() => {
    // If a color is selected and has its own images, use those; otherwise use product images
    return product.images.length > 0
      ? product.images
      : ['/images/placeholder-product.jpg'];
  }, [product.images]);

  /* --- Selection state --- */
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(
    product.colors.length > 0 ? product.colors[0] : null,
  );
  const [quantity, setQuantity] = useState(1);

  /* --- Modal state --- */
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  /* --- Derived images from selected color --- */
  const displayImages = useMemo(() => {
    if (selectedColor && selectedColor.images.length > 0) {
      return selectedColor.images;
    }
    return images;
  }, [selectedColor, images]);

  /* --- Helpers --- */
  const sizeStock = (size: string): number => {
    const found = product.sizes.find((s) => s.size === size);
    return found ? found.stock : 0;
  };

  const canAddToBag =
    !product.comingSoon &&
    selectedSize !== null &&
    sizeStock(selectedSize) > 0;

  const handleAddToBag = () => {
    if (!canAddToBag || !selectedSize) return;

    const item: CartItem = {
      id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: displayImages[0] ?? '/images/placeholder-product.jpg',
      size: selectedSize,
      color: selectedColor?.name ?? '',
      quantity,
    };

    addItem(item);
    openCart();
  };

  const categoryLabel =
    product.category === 'men' ? "Men's" : "Women's";

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        {/* -------------------------------------------------------- */}
        {/*  Two-Column Layout                                        */}
        {/* -------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* ====================================================== */}
          {/*  LEFT — Image Gallery                                   */}
          {/* ====================================================== */}
          <ScrollReveal direction="left">
            <div className="space-y-4">
              {/* Hero image */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1A1A] group cursor-crosshair">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={displayImages[activeImageIndex]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={displayImages[activeImageIndex] ?? '/images/placeholder-product.jpg'}
                      alt={`${product.name} — view ${activeImageIndex + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      priority={activeImageIndex === 0}
                    />
                    {/* Subtle gradient overlay at bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent pointer-events-none" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Thumbnails */}
              {displayImages.length > 1 && (
                <div className="flex gap-3">
                  {displayImages.slice(0, 4).map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      onClick={() => setActiveImageIndex(i)}
                      className={cn(
                        'relative aspect-[3/4] w-20 sm:w-24 overflow-hidden bg-[#1A1A1A] transition-all duration-300',
                        i === activeImageIndex
                          ? 'ring-2 ring-[#C9A84C] ring-offset-2 ring-offset-[#0A0A0A]'
                          : 'opacity-60 hover:opacity-100',
                      )}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* ====================================================== */}
          {/*  RIGHT — Product Info                                    */}
          {/* ====================================================== */}
          <ScrollReveal direction="right" delay={0.15}>
            <div className="flex flex-col">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-1.5 text-sm text-[#8A8A8A] mb-6 flex-wrap">
                <Link
                  href="/"
                  className="text-[#C9A84C] hover:text-[#D4AF37] transition-colors"
                >
                  Home
                </Link>
                <span>/</span>
                <Link
                  href="/shop"
                  className="text-[#C9A84C] hover:text-[#D4AF37] transition-colors"
                >
                  Shop
                </Link>
                <span>/</span>
                <Link
                  href={`/shop?category=${product.category}`}
                  className="text-[#C9A84C] hover:text-[#D4AF37] transition-colors"
                >
                  {categoryLabel}
                </Link>
                <span>/</span>
                <span className="text-[#F5F0E8]">{product.name}</span>
              </nav>

              {/* Name */}
              <h1 className="font-serif text-3xl md:text-4xl text-white leading-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-2xl text-[#D4AF37] font-sans font-semibold">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-lg text-[#8A8A8A] line-through font-sans">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="font-sans text-[#8A8A8A] leading-relaxed mt-6">
                {product.description}
              </p>

              {/* Divider */}
              <div className="h-px w-full bg-[#C9A84C]/30 my-8" />

              {/* -------------------------------------------------- */}
              {/*  Size Selector                                       */}
              {/* -------------------------------------------------- */}
              {product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-sans text-sm font-semibold uppercase tracking-wider text-[#F5F0E8]">
                      Size
                    </span>
                    <button
                      onClick={() => setSizeGuideOpen(true)}
                      className="font-sans text-xs text-[#C9A84C] hover:text-[#D4AF37] underline underline-offset-2 transition-colors"
                    >
                      Size Guide
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map(({ size, stock }) => {
                      const outOfStock = stock === 0;
                      const isSelected = selectedSize === size;

                      return (
                        <button
                          key={size}
                          disabled={outOfStock}
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            'relative min-w-[3rem] px-4 py-2.5 text-sm font-sans font-semibold uppercase tracking-wider transition-all duration-300',
                            isSelected
                              ? 'bg-[#C9A84C] text-[#0A0A0A]'
                              : 'border border-[#333] text-[#F5F0E8] hover:border-[#C9A84C] hover:text-[#C9A84C]',
                            outOfStock &&
                              'opacity-40 cursor-not-allowed line-through hover:border-[#333] hover:text-[#F5F0E8]',
                          )}
                          title={outOfStock ? `${size} — out of stock` : size}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* -------------------------------------------------- */}
              {/*  Color Selector                                      */}
              {/* -------------------------------------------------- */}
              {product.colors.length > 0 && (
                <div className="mb-6">
                  <span className="block font-sans text-sm font-semibold uppercase tracking-wider text-[#F5F0E8] mb-3">
                    Color{' '}
                    {selectedColor && (
                      <span className="font-normal normal-case tracking-normal text-[#8A8A8A]">
                        — {selectedColor.name}
                      </span>
                    )}
                  </span>

                  <div className="flex gap-3">
                    {product.colors.map((color) => {
                      const isSelected = selectedColor?.name === color.name;

                      return (
                        <button
                          key={color.name}
                          onClick={() => {
                            setSelectedColor(color);
                            setActiveImageIndex(0);
                          }}
                          className={cn(
                            'w-8 h-8 rounded-full transition-all duration-300',
                            isSelected
                              ? 'ring-2 ring-[#C9A84C] ring-offset-2 ring-offset-[#0A0A0A] scale-110'
                              : 'hover:scale-110',
                          )}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                          aria-label={`Select color ${color.name}`}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* -------------------------------------------------- */}
              {/*  Quantity                                             */}
              {/* -------------------------------------------------- */}
              <div className="mb-8">
                <span className="block font-sans text-sm font-semibold uppercase tracking-wider text-[#F5F0E8] mb-3">
                  Quantity
                </span>

                <div className="inline-flex items-center border border-[#333]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="w-10 h-10 flex items-center justify-center text-[#F5F0E8] hover:text-[#C9A84C] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Decrease quantity"
                  >
                    <svg
                      width="14"
                      height="2"
                      viewBox="0 0 14 2"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M0 1H14" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>

                  <span className="w-12 h-10 flex items-center justify-center text-sm font-sans font-semibold text-[#F5F0E8] border-x border-[#333] select-none">
                    {quantity}
                  </span>

                  <button
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    disabled={quantity >= 10}
                    className="w-10 h-10 flex items-center justify-center text-[#F5F0E8] hover:text-[#C9A84C] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Increase quantity"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M7 0V14M0 7H14" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* -------------------------------------------------- */}
              {/*  Action buttons                                      */}
              {/* -------------------------------------------------- */}
              <div className="space-y-3">
                {product.comingSoon ? (
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    Notify Me
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={!canAddToBag}
                    onClick={handleAddToBag}
                  >
                    {!selectedSize ? 'Select a Size' : 'Add to Bag'}
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  Add to Wishlist
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* -------------------------------------------------------- */}
        {/*  Size Guide Modal                                          */}
        {/* -------------------------------------------------------- */}
        <Modal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)}>
          <button
            onClick={() => setSizeGuideOpen(false)}
            className="absolute top-4 right-4 text-[#8A8A8A] hover:text-white transition-colors"
            aria-label="Close size guide"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 5L5 15M5 5L15 15"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <SizeGuide category={product.category} />
        </Modal>

        {/* -------------------------------------------------------- */}
        {/*  You May Also Like                                         */}
        {/* -------------------------------------------------------- */}
        <section className="mt-24">
          <ScrollReveal>
            <h2 className="font-serif text-2xl md:text-3xl text-white mb-10">
              You May Also Like
            </h2>
          </ScrollReveal>

          <div className="flex gap-5 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            {relatedProducts.map((item, i) => (
              <ScrollReveal key={item.slug} delay={i * 0.1}>
                <Link
                  href={`/product/${item.slug}`}
                  className="group flex-shrink-0 w-56 sm:w-64"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1A1A] mb-3">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="256px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0A0A]/50 to-transparent pointer-events-none" />
                  </div>
                  <h3 className="font-serif text-sm text-[#F5F0E8] group-hover:text-[#C9A84C] transition-colors leading-snug">
                    {item.name}
                  </h3>
                  <p className="font-sans text-sm text-[#D4AF37] mt-1">
                    {formatPrice(item.price)}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
