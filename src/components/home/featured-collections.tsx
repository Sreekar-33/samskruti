'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/animations/scroll-reveal';
import TextSplit from '@/components/animations/text-split';

interface CollectionCardProps {
  title: string;
  href: string;
  gradientFrom: string;
  gradientVia: string;
  delay: number;
  direction: 'left' | 'right';
}

function CollectionCard({
  title,
  href,
  gradientFrom,
  gradientVia,
  delay,
  direction,
}: CollectionCardProps) {
  return (
    <ScrollReveal direction={direction} delay={delay} duration={1}>
      <Link href={href} className="group block">
        <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
          {/* Background gradient */}
          <div
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
            style={{
              background: `linear-gradient(160deg, ${gradientFrom} 0%, ${gradientVia} 50%, #0A0A0A 100%)`,
            }}
          />

          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 collection-pattern opacity-[0.04]" />

          {/* Dark gradient overlay at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Gold border on hover */}
          <div className="absolute inset-0 border border-transparent transition-all duration-500 group-hover:border-[#C9A84C]/40 rounded-sm" />

          {/* Glow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
            <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(201,168,76,0.06)]" />
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
            <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white tracking-wider mb-4">
              {title}
            </h3>
            <div className="flex items-center gap-2 text-[#C9A84C] font-sans text-sm uppercase tracking-[0.2em]">
              <span>Explore Collection</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                &rarr;
              </span>
            </div>
            {/* Gold underline that expands on hover */}
            <div className="mt-3 h-px bg-[#C9A84C]/30 w-12 group-hover:w-24 transition-all duration-500" />
          </div>
        </div>
      </Link>
    </ScrollReveal>
  );
}

export default function FeaturedCollections() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20">
      {/* Section heading */}
      <div className="text-center mb-20">
        <ScrollReveal direction="up" delay={0}>
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-[#C9A84C] mb-4">
            Collections
          </p>
        </ScrollReveal>

        <TextSplit
          text="Find Your Style"
          tag="h2"
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-light"
          delay={0.1}
          stagger={0.03}
        />

        <ScrollReveal direction="up" delay={0.2}>
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className="block w-12 h-px bg-[#C9A84C]/30" />
            <span className="block w-1.5 h-1.5 rotate-45 bg-[#C9A84C]/40" />
            <span className="block w-12 h-px bg-[#C9A84C]/30" />
          </div>
        </ScrollReveal>
      </div>

      {/* Collection cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <CollectionCard
          title="MEN"
          href="/shop?category=men"
          gradientFrom="#0F1923"
          gradientVia="#131B26"
          delay={0}
          direction="left"
        />
        <CollectionCard
          title="WOMEN"
          href="/shop?category=women"
          gradientFrom="#23101A"
          gradientVia="#1E1015"
          delay={0.15}
          direction="right"
        />
      </div>

      <style jsx>{`
        .collection-pattern {
          background-image: radial-gradient(
            circle at 1px 1px,
            rgba(201, 168, 76, 0.3) 1px,
            transparent 0
          );
          background-size: 24px 24px;
        }
      `}</style>
    </section>
  );
}
