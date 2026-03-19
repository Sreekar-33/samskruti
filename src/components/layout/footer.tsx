'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop Men', href: '/shop?category=men' },
  { label: 'Shop Women', href: '/shop?category=women' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '#' },
];

const CUSTOMER_CARE = [
  { label: 'Size Guide', href: '#' },
  { label: 'Shipping & Returns', href: '#' },
  { label: 'FAQ', href: '#' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms', href: '#' },
];

/* ------------------------------------------------------------------ */
/*  Social icon SVGs (small inline — avoids extra deps)                */
/* ------------------------------------------------------------------ */

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345c-.091.379-.293 1.194-.333 1.361-.052.22-.174.266-.401.16-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { label: 'X', href: 'https://x.com', Icon: XIcon },
  { label: 'Pinterest', href: 'https://pinterest.com', Icon: PinterestIcon },
  { label: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'footer' }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail('');
      }
    } catch {
      // Silently handle error
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0A0A0A]">
      {/* Gold separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      {/* Main content */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-block font-serif text-3xl font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:text-gold-500"
            >
              Samskruti
            </Link>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[#8A8A8A] max-w-xs">
              Where Heritage Meets the Future
            </p>

            {/* Social icons */}
            <div className="mt-6 flex items-center gap-4">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-[#8A8A8A] transition-colors duration-300 hover:text-gold-500"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-[#F5F0E8]">
              Quick Links
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-[#8A8A8A] transition-colors duration-300 hover:text-gold-500"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Customer Care */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-[#F5F0E8]">
              Customer Care
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {CUSTOMER_CARE.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-sans text-sm text-[#8A8A8A] transition-colors duration-300 hover:text-gold-500"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Newsletter */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-[#F5F0E8]">
              Newsletter
            </h3>
            <p className="mt-5 font-sans text-sm text-[#8A8A8A]">
              Stay in the loop
            </p>

            {subscribed ? (
              <p className="mt-4 font-sans text-sm text-gold-500">
                Thank you for subscribing.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-3">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(
                    'w-full bg-transparent border border-[#333] px-4 py-3',
                    'font-sans text-sm text-cream placeholder:text-[#8A8A8A]',
                    'transition-colors duration-300 focus:outline-none focus:border-gold-500',
                  )}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className={cn(
                    'w-full bg-gold-500 px-4 py-3',
                    'font-sans text-sm font-semibold uppercase tracking-wider text-surface',
                    'transition-all duration-300 hover:brightness-110 disabled:opacity-50',
                  )}
                >
                  {submitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1A1A1A]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-5 py-6 md:flex-row md:px-10 lg:px-16">
          <p className="font-sans text-xs text-[#8A8A8A]">
            &copy; 2026 SAMSKRUTI. All rights reserved.
          </p>
          <p className="font-sans text-xs text-[#8A8A8A]">
            Crafted with heritage
          </p>
        </div>
      </div>
    </footer>
  );
}
