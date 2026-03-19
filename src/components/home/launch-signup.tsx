'use client';

import { useRef, useState, useEffect, type FormEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ScrollReveal from '@/components/animations/scroll-reveal';
import TextSplit from '@/components/animations/text-split';

/* ---------- Floating Particles (CSS-driven) ---------- */
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="floating-dot absolute rounded-full bg-[#C9A84C]"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.08 + 0.02,
            animationDuration: `${Math.random() * 15 + 10}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Trust Badge ---------- */
function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[#8A8A8A]">
      <span className="text-[#C9A84C]/60">{icon}</span>
      <span className="font-sans text-xs uppercase tracking-widest">{label}</span>
    </div>
  );
}

/* ---------- Checkmark Animation ---------- */
function CheckmarkIcon() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;
    const length = pathRef.current.getTotalLength();
    gsap.fromTo(
      pathRef.current,
      { strokeDasharray: length, strokeDashoffset: length },
      { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="inline-block mr-2">
      <path
        ref={pathRef}
        d="M5 13l4 4L19 7"
        stroke="#C9A84C"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Launch Signup Section ---------- */
export default function LaunchSignup() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'already' | 'error'>(
    'idle'
  );
  const [errorMessage, setErrorMessage] = useState('');

  /* Background glow pulse */
  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const glow = sectionRef.current.querySelector('.radial-glow');
      if (!glow) return;

      gsap.to(glow, {
        opacity: 0.07,
        scale: 1.1,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: sectionRef }
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'homepage' }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
        return;
      }

      if (data.alreadySubscribed) {
        setStatus('already');
      } else {
        setStatus('success');
        setEmail('');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please try again.');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-32 overflow-hidden"
    >
      {/* Radial gold glow background */}
      <div
        className="radial-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.04] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* Gold ornament */}
        <ScrollReveal direction="up" delay={0}>
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className="block w-10 h-px bg-[#C9A84C]/40" />
            <span className="block w-2 h-2 rotate-45 border border-[#C9A84C]/60" />
            <span className="block w-10 h-px bg-[#C9A84C]/40" />
          </div>
        </ScrollReveal>

        {/* Heading */}
        <TextSplit
          text="Be the First"
          tag="h2"
          className="font-serif text-5xl md:text-6xl lg:text-7xl text-white font-light justify-center"
          delay={0.1}
          stagger={0.04}
          goldShimmer
        />

        {/* Subheading */}
        <ScrollReveal direction="up" delay={0.2}>
          <p className="font-sans text-lg text-[#8A8A8A] leading-relaxed mt-6 mb-10">
            Sign up to get early access to our debut collection and exclusive launch offers.
          </p>
        </ScrollReveal>

        {/* Email form */}
        <ScrollReveal direction="up" delay={0.3}>
          {status === 'success' ? (
            <div className="flex items-center justify-center py-4 text-[#C9A84C] font-sans">
              <CheckmarkIcon />
              <span>Welcome to the Samskruti family. We&apos;ll be in touch.</span>
            </div>
          ) : status === 'already' ? (
            <div className="flex items-center justify-center py-4 text-[#C9A84C] font-sans">
              <CheckmarkIcon />
              <span>You&apos;re already on the list. Stay tuned!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="Enter your email"
                required
                className="flex-1 bg-[#1A1A1A] border border-[#333] sm:rounded-l sm:rounded-r-none rounded-t sm:rounded-t-none px-5 py-4 font-sans text-[#F5F0E8] placeholder:text-[#555] focus:outline-none focus:border-[#C9A84C] transition-colors duration-300"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-[#C9A84C] text-[#0A0A0A] font-sans font-semibold text-sm uppercase tracking-[0.2em] px-8 py-4 sm:rounded-r sm:rounded-l-none rounded-b sm:rounded-b-none transition-all duration-300 hover:bg-[#D4AF37] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                    Sending
                  </span>
                ) : (
                  'Notify Me'
                )}
              </button>
            </form>
          )}

          {status === 'error' && (
            <p className="mt-3 font-sans text-sm text-red-400">{errorMessage}</p>
          )}
        </ScrollReveal>

        {/* Social proof */}
        <ScrollReveal direction="up" delay={0.4}>
          <p className="font-sans text-sm text-[#555] mt-6">
            Join the waitlist for exclusive early access
          </p>
        </ScrollReveal>

        {/* Trust badges */}
        <ScrollReveal direction="up" delay={0.5}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16">
            <TrustBadge
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              }
              label="Free Shipping"
            />
            <TrustBadge
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              }
              label="Premium Quality"
            />
            <TrustBadge
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
                </svg>
              }
              label="Made in India"
            />
          </div>
        </ScrollReveal>
      </div>

      {/* Floating dot animation */}
      <style jsx>{`
        @keyframes floatDot {
          0% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(15px, -20px);
          }
          50% {
            transform: translate(-10px, -40px);
          }
          75% {
            transform: translate(20px, -20px);
          }
          100% {
            transform: translate(0, 0);
          }
        }

        .floating-dot {
          animation: floatDot var(--duration, 12s) ease-in-out infinite;
          animation-duration: inherit;
        }
      `}</style>
    </section>
  );
}
