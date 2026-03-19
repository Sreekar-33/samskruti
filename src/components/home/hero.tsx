'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import MagneticButton from '@/components/animations/magnetic-button';
import Link from 'next/link';

/* ---------- Gold particle canvas ---------- */
function GoldParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      opacityDirection: number;
    }

    const particles: Particle[] = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.05 + 0.02,
      opacityDirection: Math.random() > 0.5 ? 1 : -1,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += p.opacityDirection * 0.0003;

        if (p.opacity > 0.07 || p.opacity < 0.01) p.opacityDirection *= -1;
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity})`;
        ctx.fill();
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

/* ---------- Hero Component ---------- */
export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [animComplete, setAnimComplete] = useState(false);

  useGSAP(
    () => {
      if (!wordmarkRef.current) return;

      const letters = wordmarkRef.current.querySelectorAll('.hero-letter');
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => setAnimComplete(true),
      });

      // Letters stagger in
      tl.fromTo(
        letters,
        { opacity: 0, y: 60, rotateX: -50 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.06,
        }
      );

      // Tagline fades in
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.3'
      );

      // CTA fades in
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      );

      // Scroll indicator
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.2'
      );
    },
    { scope: heroRef }
  );

  const wordmarkText = 'SAMSKRUTI';

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 hero-gradient" aria-hidden="true" />

      {/* Gold particles */}
      <GoldParticles />

      {/* Decorative Indian motif patterns — top-left and bottom-right */}
      <svg
        className="absolute top-8 left-8 w-36 h-36 md:w-52 md:h-52 opacity-[0.03]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="90" stroke="#C9A84C" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="70" stroke="#C9A84C" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="50" stroke="#C9A84C" strokeWidth="0.5" />
        <path
          d="M100 10 C120 50 150 70 190 100 C150 130 120 150 100 190 C80 150 50 130 10 100 C50 70 80 50 100 10Z"
          stroke="#C9A84C"
          strokeWidth="0.5"
        />
        <path
          d="M100 30 C115 60 140 80 170 100 C140 120 115 140 100 170 C85 140 60 120 30 100 C60 80 85 60 100 30Z"
          stroke="#C9A84C"
          strokeWidth="0.5"
        />
      </svg>

      <svg
        className="absolute bottom-8 right-8 w-36 h-36 md:w-52 md:h-52 opacity-[0.03] rotate-45"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="90" stroke="#C9A84C" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="70" stroke="#C9A84C" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="50" stroke="#C9A84C" strokeWidth="0.5" />
        <path
          d="M100 10 Q130 40 190 100 Q130 160 100 190 Q70 160 10 100 Q70 40 100 10Z"
          stroke="#C9A84C"
          strokeWidth="0.5"
        />
      </svg>

      {/* Center content */}
      <div className="relative z-10 text-center px-4">
        {/* Gold diamond ornament */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="block w-8 h-px bg-[#C9A84C]/40" />
          <span className="block w-2 h-2 rotate-45 border border-[#C9A84C]/60" />
          <span className="block w-8 h-px bg-[#C9A84C]/40" />
        </div>

        {/* Wordmark */}
        <h1
          ref={wordmarkRef}
          className="font-serif uppercase tracking-[0.4em] text-7xl md:text-8xl lg:text-9xl text-white select-none"
          style={{ perspective: '800px' }}
        >
          {wordmarkText.split('').map((letter, i) => (
            <span
              key={i}
              className={`hero-letter inline-block ${animComplete ? 'hero-shimmer' : ''}`}
              style={{ opacity: 0, willChange: 'transform, opacity' }}
            >
              {letter}
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mt-6 font-sans text-lg md:text-xl tracking-wider text-[#8A8A8A]"
          style={{ opacity: 0 }}
        >
          Where Heritage Meets the Future
        </p>

        {/* CTA Button */}
        <div ref={ctaRef} className="mt-10" style={{ opacity: 0 }}>
          <Link href="/shop">
            <MagneticButton
              className="px-10 py-4 border border-[#C9A84C] text-[#C9A84C] font-sans text-sm uppercase tracking-[0.25em] transition-all duration-500 hover:bg-[#C9A84C] hover:text-[#0A0A0A]"
              strength={0.2}
            >
              Explore Collection
            </MagneticButton>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ opacity: 0 }}
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#8A8A8A]">
          Scroll
        </span>
        <span className="scroll-line block w-px h-8 bg-gradient-to-b from-[#C9A84C] to-transparent overflow-hidden relative">
          <span className="absolute top-0 left-0 w-full h-full bg-[#C9A84C] scroll-line-inner" />
        </span>
      </div>

      {/* Inline styles for animations */}
      <style jsx>{`
        .hero-gradient {
          background: linear-gradient(
            135deg,
            #0a0a0a 0%,
            #1a1a1a 40%,
            #0d0d0d 70%,
            #0a0a0a 100%
          );
          background-size: 400% 400%;
          animation: gradientShift 12s ease-in-out infinite;
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 0%;
          }
          25% {
            background-position: 100% 50%;
          }
          50% {
            background-position: 50% 100%;
          }
          75% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 0% 0%;
          }
        }

        .hero-shimmer {
          background: linear-gradient(
            90deg,
            #ffffff 0%,
            #ffffff 40%,
            #c9a84c 50%,
            #ffffff 60%,
            #ffffff 100%
          );
          background-size: 300% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textShimmer 4s ease-in-out infinite;
        }

        @keyframes textShimmer {
          0% {
            background-position: 200% center;
          }
          100% {
            background-position: -200% center;
          }
        }

        .scroll-line-inner {
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0% {
            transform: translateY(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(100%);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
