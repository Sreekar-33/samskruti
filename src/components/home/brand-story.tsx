'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ScrollReveal from '@/components/animations/scroll-reveal';
import TextSplit from '@/components/animations/text-split';
import Parallax from '@/components/animations/parallax';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const verticalLineRef = useRef<HTMLDivElement>(null);

  /* Vertical gold accent line that draws as user scrolls */
  useGSAP(
    () => {
      if (!verticalLineRef.current || !sectionRef.current) return;

      gsap.fromTo(
        verticalLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 overflow-hidden">
      {/* Parallax background pattern */}
      <Parallax speed={0.15} className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 brand-story-pattern opacity-[0.025]" aria-hidden="true" />
      </Parallax>

      {/* Vertical gold accent on left */}
      <div
        ref={verticalLineRef}
        className="absolute left-8 md:left-16 top-32 bottom-32 w-px bg-gradient-to-b from-transparent via-[#C9A84C]/40 to-transparent origin-top"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12">
        {/* Gold label */}
        <ScrollReveal direction="up" delay={0}>
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-[#C9A84C] mb-6">
            Our Story
          </p>
        </ScrollReveal>

        {/* Gold line divider */}
        <ScrollReveal direction="left" delay={0.1}>
          <div className="w-16 h-px bg-[#C9A84C]/30 mb-10" />
        </ScrollReveal>

        {/* Main heading */}
        <TextSplit
          text="Rooted in Tradition. Designed for Tomorrow."
          tag="h2"
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.15] font-light"
          delay={0.15}
          stagger={0.025}
          goldShimmer
        />

        {/* Gold ornament divider */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="flex items-center gap-3 my-12">
            <span className="block flex-1 h-px bg-gradient-to-r from-[#C9A84C]/30 to-transparent" />
            <span className="block w-1.5 h-1.5 rotate-45 bg-[#C9A84C]/50" />
            <span className="block flex-1 h-px bg-gradient-to-l from-[#C9A84C]/30 to-transparent" />
          </div>
        </ScrollReveal>

        {/* Paragraphs */}
        <ScrollReveal direction="up" delay={0.1}>
          <p className="font-sans text-lg text-[#8A8A8A] leading-relaxed mb-8">
            Samskruti is born from a deep reverence for the artisans whose hands have woven stories
            into fabric for generations. Every thread carries the weight of centuries-old techniques
            passed down through families who have made textile craft their life&apos;s calling
            &mdash; from the intricate Banarasi brocades of Varanasi to the delicate Kanjivaram
            silks of Tamil Nadu.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <p className="font-sans text-lg text-[#8A8A8A] leading-relaxed mb-8">
            We believe heritage should not live in museums. It should walk the streets, command
            boardrooms, and grace every celebration. Our design philosophy bridges the sacred
            geometry of Indian textiles with the clean lines of contemporary fashion &mdash;
            creating pieces that feel timeless yet unmistakably modern.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <p className="font-sans text-lg text-[#8A8A8A] leading-relaxed">
            Each Samskruti garment is a collaboration between master weavers and modern designers,
            a dialogue between past and future. The result is fashion that does not follow trends
            &mdash; it transcends them. This is not just clothing. This is culture, reimagined.
          </p>
        </ScrollReveal>

        {/* Bottom gold line */}
        <ScrollReveal direction="up" delay={0.35}>
          <div className="flex items-center gap-3 mt-16">
            <span className="block w-12 h-px bg-[#C9A84C]/30" />
            <span className="block w-1.5 h-1.5 rotate-45 border border-[#C9A84C]/40" />
          </div>
        </ScrollReveal>
      </div>

      {/* Inline pattern styles */}
      <style jsx>{`
        .brand-story-pattern {
          background-image: repeating-conic-gradient(
            #c9a84c 0% 25%,
            transparent 0% 50%
          );
          background-size: 60px 60px;
          mask-image: radial-gradient(
            ellipse at center,
            black 30%,
            transparent 70%
          );
          -webkit-mask-image: radial-gradient(
            ellipse at center,
            black 30%,
            transparent 70%
          );
        }
      `}</style>
    </section>
  );
}
