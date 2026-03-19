'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
] as const;

/* ------------------------------------------------------------------ */
/*  Mobile overlay animation helpers                                   */
/* ------------------------------------------------------------------ */

const overlayVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

const menuVariants = {
  closed: { x: '100%' },
  open: { x: 0, transition: { type: 'spring', damping: 30, stiffness: 300 } },
};

const linkVariants = {
  closed: { opacity: 0, y: 20 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.4, ease: 'easeOut' },
  }),
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out',
          scrolled
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md shadow-[0_1px_0_rgba(212,175,55,0.08)]'
            : 'bg-transparent',
        )}
      >
        <nav className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
          {/* ---- Left: Wordmark ---- */}
          <Link
            href="/"
            className="group relative z-10 font-serif text-xl md:text-2xl font-semibold uppercase tracking-[0.3em] text-white transition-colors duration-300 hover:text-gold-500"
          >
            Samskruti
          </Link>

          {/* ---- Center: Desktop Nav Links ---- */}
          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      'relative font-sans text-sm uppercase tracking-wider transition-colors duration-300',
                      isActive ? 'text-gold-500' : 'text-cream/80 hover:text-gold-500',
                    )}
                  >
                    {label}
                    {/* Active underline */}
                    <span
                      className={cn(
                        'absolute -bottom-1 left-0 h-px bg-gold-500 transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full',
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ---- Right: Icons ---- */}
          <div className="flex items-center gap-4 md:gap-5">
            <button
              type="button"
              aria-label="Search"
              className="text-cream/80 transition-colors duration-300 hover:text-gold-500"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              aria-label="Wishlist"
              className="text-cream/80 transition-colors duration-300 hover:text-gold-500"
            >
              <Heart className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              aria-label={`Cart — ${totalItems} items`}
              onClick={openCart}
              className="relative text-cream/80 transition-colors duration-300 hover:text-gold-500"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[10px] font-semibold leading-none text-surface">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-cream/80 transition-colors duration-300 hover:text-gold-500"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* ---- Mobile Full-screen Overlay ---- */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              className="fixed inset-0 z-[60] bg-black/60"
              initial="closed"
              animate="open"
              exit="closed"
              variants={overlayVariants}
              transition={{ duration: 0.3 }}
              onClick={closeMobile}
              aria-hidden
            />

            {/* Panel */}
            <motion.div
              key="mobile-panel"
              className="fixed inset-0 z-[70] flex flex-col bg-surface"
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
            >
              {/* Header row */}
              <div className="flex h-16 items-center justify-between px-5">
                <Link
                  href="/"
                  onClick={closeMobile}
                  className="font-serif text-xl font-semibold uppercase tracking-[0.3em] text-white"
                >
                  Samskruti
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={closeMobile}
                  className="text-cream/80 transition-colors duration-300 hover:text-gold-500"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-1 flex-col items-center justify-center gap-10">
                {NAV_LINKS.map(({ label, href }, i) => {
                  const isActive = pathname === href;
                  return (
                    <motion.div
                      key={href}
                      custom={i}
                      variants={linkVariants}
                      initial="closed"
                      animate="open"
                    >
                      <Link
                        href={href}
                        onClick={closeMobile}
                        className={cn(
                          'font-serif text-4xl uppercase tracking-[0.2em] transition-colors duration-300',
                          isActive ? 'text-gold-500' : 'text-white hover:text-gold-500',
                        )}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom bar */}
              <div className="px-5 pb-8 text-center">
                <p className="font-sans text-xs tracking-wider text-[#8A8A8A]">
                  Where Heritage Meets the Future
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
