'use client';

import { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', damping: 30, stiffness: 300 },
  },
  exit: {
    x: '100%',
    transition: { type: 'tween', duration: 0.3, ease: 'easeInOut' },
  },
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    totalItems,
    subtotal,
    closeCart,
    removeItem,
    updateQuantity,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);

  /* Close on Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isCartOpen, closeCart]);

  /* Lock body scroll + focus trap */
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      // Focus the drawer container for keyboard accessibility
      drawerRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  /* Trap tab focus inside the drawer */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a, button, input, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [],
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[80]" onKeyDown={handleKeyDown}>
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            aria-hidden
          />

          {/* Drawer */}
          <motion.div
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-label="Shopping bag"
            aria-modal="true"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#0A0A0A] shadow-2xl outline-none"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1A1A1A] px-6 py-5">
              <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-white">
                Your Bag
                {totalItems > 0 && (
                  <span className="ml-2 text-[#8A8A8A]">({totalItems})</span>
                )}
              </h2>
              <button
                type="button"
                aria-label="Close bag"
                onClick={closeCart}
                className="text-cream/80 transition-colors duration-300 hover:text-gold-500"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            {items.length === 0 ? (
              /* Empty state */
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6">
                <ShoppingBag className="h-12 w-12 text-[#333]" strokeWidth={1} />
                <p className="font-sans text-sm text-[#8A8A8A]">Your bag is empty</p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className={cn(
                    'inline-block border border-gold-500 px-6 py-3',
                    'font-sans text-sm font-semibold uppercase tracking-wider text-gold-500',
                    'transition-all duration-300 hover:bg-gold-500 hover:text-surface',
                  )}
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              /* Items list */
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <ul className="flex flex-col divide-y divide-[#1A1A1A]">
                  {items.map((item) => {
                    const key = `${item.id}__${item.size}__${item.color}`;
                    return (
                      <li key={key} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                        {/* Thumbnail */}
                        <div className="relative h-20 w-20 flex-shrink-0 bg-[#1A1A1A] overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div>
                            <h3 className="font-sans text-sm font-medium text-white truncate">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 font-sans text-xs text-[#8A8A8A]">
                              {item.size} / {item.color}
                            </p>
                          </div>

                          <div className="flex items-center justify-between">
                            {/* Quantity controls */}
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  item.quantity > 1
                                    ? updateQuantity(item.id, item.size, item.color, item.quantity - 1)
                                    : removeItem(item.id, item.size, item.color)
                                }
                                className="flex h-7 w-7 items-center justify-center border border-[#333] text-cream/60 transition-colors hover:border-gold-500 hover:text-gold-500"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[1.5rem] text-center font-sans text-sm text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() =>
                                  updateQuantity(item.id, item.size, item.color, item.quantity + 1)
                                }
                                className="flex h-7 w-7 items-center justify-center border border-[#333] text-cream/60 transition-colors hover:border-gold-500 hover:text-gold-500"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {/* Price */}
                            <p className="font-sans text-sm font-medium text-white">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => removeItem(item.id, item.size, item.color)}
                          className="self-start text-[#8A8A8A] transition-colors duration-300 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#1A1A1A] px-6 py-5">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-sans text-sm uppercase tracking-wider text-[#8A8A8A]">
                    Subtotal
                  </span>
                  <span className="font-sans text-lg font-medium text-white">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const res = await fetch('/api/checkout', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          items: items.map((item) => ({
                            productId: item.id,
                            quantity: item.quantity,
                            size: item.size,
                            color: item.color,
                          })),
                        }),
                      });
                      const data = await res.json();
                      if (data.sessionId) {
                        const stripe = await import('@stripe/stripe-js').then((m) =>
                          m.loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
                        );
                        await stripe?.redirectToCheckout({ sessionId: data.sessionId });
                      }
                    } catch {
                      // Handle error silently
                    }
                    closeCart();
                  }}
                  className={cn(
                    'block w-full bg-gold-500 py-4 text-center',
                    'font-sans text-sm font-semibold uppercase tracking-wider text-surface',
                    'transition-all duration-300 hover:brightness-110',
                  )}
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
