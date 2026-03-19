import Hero from '@/components/home/hero';
import BrandStory from '@/components/home/brand-story';
import FeaturedCollections from '@/components/home/featured-collections';
import ProductShowcase from '@/components/home/product-showcase';
import LaunchSignup from '@/components/home/launch-signup';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <BrandStory />
      <FeaturedCollections />
      <ProductShowcase />
      <LaunchSignup />
    </main>
  );
}
