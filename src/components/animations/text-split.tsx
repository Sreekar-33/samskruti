'use client';

import { useRef, type ElementType } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

type TagType = 'h1' | 'h2' | 'h3' | 'p';

interface TextSplitProps {
  text: string;
  className?: string;
  tag?: TagType;
  delay?: number;
  stagger?: number;
  goldShimmer?: boolean;
}

export default function TextSplit({
  text,
  className,
  tag = 'h2',
  delay = 0,
  stagger = 0.03,
  goldShimmer = false,
}: TextSplitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const Tag = tag as ElementType;

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const chars = containerRef.current.querySelectorAll('.split-char');

      if (chars.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        chars,
        {
          opacity: 0,
          y: 40,
          rotateX: -45,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.6,
          delay,
          stagger,
          ease: 'power3.out',
        }
      );

      // Gold shimmer effect: a highlight sweeps across the text after reveal
      if (goldShimmer) {
        tl.fromTo(
          chars,
          {
            color: '#FFFFFF',
          },
          {
            color: '#C9A84C',
            duration: 0.3,
            stagger: stagger * 0.5,
            ease: 'power1.inOut',
          },
          `-=${chars.length * stagger * 0.3}`
        );

        tl.to(
          chars,
          {
            color: '#FFFFFF',
            duration: 0.4,
            stagger: stagger * 0.5,
            ease: 'power1.inOut',
          },
          '>'
        );
      }
    },
    { scope: containerRef, dependencies: [text, delay, stagger, goldShimmer] }
  );

  // Split text into words, then characters, preserving spaces between words
  const words = text.split(' ');

  return (
    <div ref={containerRef} style={{ perspective: '600px' }}>
      <Tag className={className} style={{ display: 'flex', flexWrap: 'wrap' as const }}>
        {words.map((word, wordIndex) => (
          <span
            key={`word-${wordIndex}`}
            style={{ display: 'inline-flex', whiteSpace: 'pre' }}
          >
            {word.split('').map((char, charIndex) => (
              <span
                key={`char-${wordIndex}-${charIndex}`}
                className="split-char"
                style={{
                  display: 'inline-block',
                  opacity: 0,
                  willChange: 'transform, opacity',
                }}
              >
                {char}
              </span>
            ))}
            {/* Add space after each word except the last */}
            {wordIndex < words.length - 1 && (
              <span style={{ display: 'inline-block', width: '0.3em' }}>&nbsp;</span>
            )}
          </span>
        ))}
      </Tag>
    </div>
  );
}
