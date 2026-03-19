'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import ScrollReveal from '@/components/animations/scroll-reveal';
import TextSplit from '@/components/animations/text-split';
import MagneticButton from '@/components/animations/magnetic-button';

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ──────────────────────────────────────────────────────────── */

const milestones = [
  {
    number: '01',
    title: 'The Spark',
    body: 'Samskruti was born from a simple yet powerful desire — to honor the depth of Indian craftsmanship while speaking to a generation that moves between tradition and tomorrow. We saw a gap where heritage felt forgotten, and set out to change that.',
  },
  {
    number: '02',
    title: 'The Vision',
    body: 'We envisioned a bridge between centuries-old textile traditions and the raw energy of contemporary streetwear. A place where block-print meets bold silhouettes, and where the stories woven into every thread are worn with pride.',
  },
  {
    number: '03',
    title: 'The Craft',
    body: 'Every piece is designed with intention. Heritage motifs — paisleys, temple borders, intricate jaali patterns — are distilled into clean, modern silhouettes. Each garment is a dialogue between what was and what could be.',
  },
  {
    number: '04',
    title: 'The Future',
    body: 'We are building more than a brand. We are building a community that celebrates cultural pride through fashion — one that carries its roots forward, not as relics, but as living, breathing expressions of identity.',
  },
];

const values = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4L28 16H40L30 24L34 36L24 28L14 36L18 24L8 16H20L24 4Z" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
        <circle cx="24" cy="24" r="20" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="2 4" />
      </svg>
    ),
    title: 'Heritage',
    description:
      'We honour centuries of Indian textile mastery — from the intricate Banarasi weaves to the bold Ajrakh prints. Every collection pays tribute to the artisans whose hands shaped an extraordinary legacy.',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 8V40M8 24H40" stroke="#C9A84C" strokeWidth="1.5" />
        <rect x="14" y="14" width="20" height="20" rx="2" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="2 4" />
        <circle cx="24" cy="24" r="6" stroke="#C9A84C" strokeWidth="1" />
      </svg>
    ),
    title: 'Innovation',
    description:
      'Modern design meets ancient craft. We use contemporary construction techniques and progressive silhouettes to translate traditional artistry into pieces that feel entirely of this moment.',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 6C24 6 14 18 14 28C14 33.5228 18.4772 38 24 38C29.5228 38 34 33.5228 34 28C34 18 24 6 24 6Z" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
        <path d="M20 28C20 30.2091 21.7909 32 24 32" stroke="#C9A84C" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
    title: 'Sustainability',
    description:
      'Conscious fashion is at our core. We champion quality over quantity, small-batch production, and ethical sourcing — because the most beautiful garment is one that respects the world it was made in.',
  },
];

/* ─── Hero ──────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06)_0%,transparent_70%)]" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <ScrollReveal delay={0.1}>
          <span className="mb-6 inline-block text-xs uppercase tracking-[0.3em] text-[#C9A84C]">
            Our Story
          </span>
        </ScrollReveal>

        <TextSplit
          text="Where Heritage Meets the Future"
          tag="h1"
          className="font-serif text-5xl font-light leading-[1.1] text-white md:text-7xl"
          delay={0.3}
          goldShimmer
        />

        <ScrollReveal delay={0.8}>
          <div className="mt-10 h-px w-24 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─── Journey / Timeline ────────────────────────────────────────────── */

function Journey() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!lineRef.current || !sectionRef.current) return;

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 0.6,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative bg-[#0A0A0A] py-32">
      <div className="mx-auto max-w-5xl px-6">
        <ScrollReveal>
          <span className="mb-4 block text-center text-xs uppercase tracking-[0.3em] text-[#C9A84C]">
            The Journey
          </span>
        </ScrollReveal>

        <div className="relative mt-20">
          {/* Vertical gold connector line */}
          <div
            ref={lineRef}
            className="absolute left-6 top-0 hidden h-full w-px origin-top bg-gradient-to-b from-[#C9A84C] via-[#D4AF37] to-[#C9A84C]/30 md:left-1/2 md:block"
            style={{ transform: 'scaleY(0)' }}
          />

          <div className="flex flex-col gap-24">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={m.number}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } md:items-center`}
                >
                  {/* Content */}
                  <div className={`md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                    <ScrollReveal direction={isLeft ? 'left' : 'right'} delay={i * 0.1}>
                      <span className="font-serif text-5xl font-light text-[#C9A84C]/20">
                        {m.number}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl text-white md:text-3xl">
                        {m.title}
                      </h3>
                      <p className="mt-4 font-sans text-base leading-relaxed text-[#8A8A8A]">
                        {m.body}
                      </p>
                    </ScrollReveal>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-6 top-4 z-10 hidden md:left-1/2 md:block md:-translate-x-1/2">
                    <ScrollReveal delay={i * 0.1 + 0.2}>
                      <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[#C9A84C] bg-[#0A0A0A]">
                        <div className="h-2 w-2 rounded-full bg-[#C9A84C]" />
                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Empty spacer for the other side */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Values ────────────────────────────────────────────────────────── */

function Values() {
  return (
    <section className="bg-[#1A1A1A] py-32">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <span className="mb-4 block text-center text-xs uppercase tracking-[0.3em] text-[#C9A84C]">
            Our Values
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <h2 className="mx-auto mb-20 max-w-2xl text-center font-serif text-3xl font-light text-white md:text-4xl">
            The principles that shape every thread
          </h2>
        </ScrollReveal>

        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} direction="up" delay={i * 0.15}>
              <div className="group flex flex-col items-center text-center md:items-start md:text-left">
                {/* Icon */}
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A84C]/20 transition-colors duration-500 group-hover:border-[#C9A84C]/60">
                  {v.icon}
                </div>
                <h3 className="mb-3 font-serif text-xl text-white">{v.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-[#8A8A8A]">
                  {v.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Vision Statement ──────────────────────────────────────────────── */

function VisionStatement() {
  return (
    <section className="bg-[#0A0A0A] py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <ScrollReveal>
          <div className="relative">
            {/* Decorative gold quotation marks */}
            <span
              className="pointer-events-none absolute -left-4 -top-10 select-none font-serif text-8xl leading-none text-[#C9A84C]/20 md:-left-12 md:-top-14 md:text-[10rem]"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <span
              className="pointer-events-none absolute -bottom-16 -right-4 select-none font-serif text-8xl leading-none text-[#C9A84C]/20 md:-bottom-20 md:-right-12 md:text-[10rem]"
              aria-hidden="true"
            >
              &rdquo;
            </span>

            <blockquote className="relative z-10">
              <p className="font-serif text-3xl font-light italic leading-snug text-[#F5F0E8] md:text-5xl md:leading-snug">
                Fashion is not just what you wear — it&apos;s the story you carry.
              </p>
            </blockquote>

            <footer className="mt-10">
              <div className="mx-auto mb-6 h-px w-16 bg-[#C9A84C]/40" />
              <cite className="not-italic text-sm uppercase tracking-[0.2em] text-[#C9A84C]">
                — The Samskruti Team
              </cite>
            </footer>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────────────────── */

function CTA() {
  return (
    <section className="bg-[#0A0A0A] py-20">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <ScrollReveal>
          <h2 className="font-serif text-3xl font-light text-white md:text-4xl">
            Join the Movement
          </h2>
          <p className="mt-4 font-sans text-[#8A8A8A]">
            Be part of our story. Wear your heritage.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-10 inline-block">
            <Link href="/shop">
              <MagneticButton
                className="rounded-none border border-[#C9A84C] bg-transparent px-12 py-4 font-sans text-sm uppercase tracking-[0.2em] text-[#C9A84C] transition-colors duration-300 hover:bg-[#C9A84C] hover:text-[#0A0A0A]"
                strength={0.25}
              >
                Explore the Collection
              </MagneticButton>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─── Main Export ────────────────────────────────────────────────────── */

export default function AboutContent() {
  return (
    <>
      <Hero />
      <Journey />
      <Values />
      <VisionStatement />
      <CTA />
    </>
  );
}
