'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ScrollReveal from '@/components/animations/scroll-reveal';
import TextSplit from '@/components/animations/text-split';

gsap.registerPlugin(ScrollTrigger);

/* ---------- Product Data ---------- */
interface Product {
  id: number;
  name: string;
  type: string;
  price: string;
  gradient: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Ananya Silk Drape',
    type: 'Handwoven Saree',
    price: '₹24,500',
    gradient: 'linear-gradient(160deg, #1A1520 0%, #252025 50%, #1A1A1A 100%)',
  },
  {
    id: 2,
    name: 'Vihaan Heritage Sherwani',
    type: 'Occasion Wear',
    price: '₹38,000',
    gradient: 'linear-gradient(160deg, #151A20 0%, #1E2328 50%, #1A1A1A 100%)',
  },
  {
    id: 3,
    name: 'Kavya Zari Lehenga',
    type: 'Bridal Collection',
    price: '₹62,000',
    gradient: 'linear-gradient(160deg, #201518 0%, #281E22 50%, #1A1A1A 100%)',
  },
  {
    id: 4,
    name: 'Arjun Bandhgala',
    type: 'Contemporary Formal',
    price: '₹18,500',
    gradient: 'linear-gradient(160deg, #15181D 0%, #1E2126 50%, #1A1A1A 100%)',
  },
  {
    id: 5,
    name: 'Meera Chanderi Dupatta',
    type: 'Artisan Accessory',
    price: '₹8,900',
    gradient: 'linear-gradient(160deg, #1A1A15 0%, #25251E 50%, #1A1A1A 100%)',
  },
  {
    id: 6,
    name: 'Rohan Nehru Jacket',
    type: 'Heritage Fusion',
    price: '₹15,200',
    gradient: 'linear-gradient(160deg, #181518 0%, #221E22 50%, #1A1A1A 100%)',
  },
];

/* ---------- Product Card ---------- */
function ProductCard({ product }: { product: Product }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(cardRef.current, {
      rotateY: x * 8,
      rotateX: -y * 8,
      y: -8,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  return (
    <div
      ref={cardRef}
      className="w-[280px] md:w-[300px] flex-shrink-0 group"
      style={{ perspective: '800px', willChange: 'transform' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="bg-[#1A1A1A] rounded-sm overflow-hidden border border-transparent transition-all duration-500 group-hover:border-[#C9A84C]/20 group-hover:shadow-[0_0_30px_rgba(201,168,76,0.08)]">
        {/* Image placeholder */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <div className="absolute inset-0" style={{ background: product.gradient }} />

          {/* Subtle pattern */}
          <div className="absolute inset-0 product-card-pattern opacity-[0.03]" />

          {/* Coming Soon badge */}
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#1A1A1A]/80 backdrop-blur-sm rounded-sm">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">
              Coming Soon
            </span>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/[0.03] transition-colors duration-500" />
        </div>

        {/* Product info */}
        <div className="p-5">
          <h3 className="font-serif text-xl text-white mb-1 group-hover:text-[#F5F0E8] transition-colors">
            {product.name}
          </h3>
          <p className="font-sans text-sm text-[#8A8A8A] mb-3">{product.type}</p>
          <p className="font-sans text-[#D4AF37] font-medium">{product.price}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Product Showcase Section ---------- */
export default function ProductShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const scrollWidth = track.scrollWidth - sectionRef.current.offsetWidth;

      if (scrollWidth <= 0) return;

      gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="py-32 overflow-hidden">
      {/* Heading area — outside the pinned section */}
      <div className="px-6 md:px-12 lg:px-20 mb-16">
        <ScrollReveal direction="up" delay={0}>
          <p className="font-sans text-xs uppercase tracking-[0.35em] text-[#C9A84C] mb-4">
            Featured
          </p>
        </ScrollReveal>

        <TextSplit
          text="Curated for You"
          tag="h2"
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-light"
          delay={0.1}
          stagger={0.03}
        />

        <ScrollReveal direction="up" delay={0.2}>
          <div className="w-16 h-px bg-[#C9A84C]/30 mt-8" />
        </ScrollReveal>
      </div>

      {/* Horizontal scroll pinned section */}
      <div ref={sectionRef} className="h-screen flex items-center overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 md:gap-8 pl-6 md:pl-12 lg:pl-20 pr-20"
          style={{ width: 'max-content', willChange: 'transform' }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .product-card-pattern {
          background-image: repeating-linear-gradient(
            45deg,
            rgba(201, 168, 76, 0.1) 0px,
            rgba(201, 168, 76, 0.1) 1px,
            transparent 1px,
            transparent 12px
          );
        }
      `}</style>
    </section>
  );
}
