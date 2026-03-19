import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@/models/Product';
import { slugify } from '@/lib/utils';

const SEED_PRODUCTS = [
  // Men's products (6)
  {
    name: 'Midnight Kurta',
    description: 'A refined midnight-blue kurta crafted from premium cotton silk, featuring subtle tonal embroidery along the collar and cuffs. Perfect for festive evenings.',
    price: 3499,
    compareAtPrice: 4499,
    category: 'men' as const,
    type: 'kurta' as const,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 15 },
      { size: 'M', stock: 25 },
      { size: 'L', stock: 20 },
      { size: 'XL', stock: 10 },
    ],
    colors: [
      { name: 'Midnight Blue', hex: '#191970', images: [] },
      { name: 'Charcoal', hex: '#36454F', images: [] },
    ],
    featured: true,
    comingSoon: true,
  },
  {
    name: 'Heritage Hoodie',
    description: 'A heavyweight organic cotton hoodie with hand-stitched heritage motifs. Relaxed fit with a kangaroo pocket and brushed fleece interior.',
    price: 2999,
    category: 'men' as const,
    type: 'hoodie' as const,
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 20 },
      { size: 'M', stock: 30 },
      { size: 'L', stock: 25 },
      { size: 'XL', stock: 15 },
    ],
    colors: [
      { name: 'Olive', hex: '#556B2F', images: [] },
      { name: 'Black', hex: '#000000', images: [] },
    ],
    featured: true,
    comingSoon: true,
  },
  {
    name: 'Zenith T-Shirt',
    description: 'Ultra-soft Supima cotton t-shirt with a minimal embossed logo. Drop-shoulder fit for an effortlessly modern silhouette.',
    price: 1499,
    compareAtPrice: 1999,
    category: 'men' as const,
    type: 'tshirt' as const,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 30 },
      { size: 'M', stock: 40 },
      { size: 'L', stock: 35 },
      { size: 'XL', stock: 20 },
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF', images: [] },
      { name: 'Stone', hex: '#D2B48C', images: [] },
    ],
    featured: false,
    comingSoon: true,
  },
  {
    name: 'Monarch Shirt',
    description: 'A crisp linen-cotton blend shirt with mother-of-pearl buttons. Tailored for a sharp yet comfortable fit that transitions from desk to dinner.',
    price: 2499,
    category: 'men' as const,
    type: 'shirt' as const,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 18 },
      { size: 'M', stock: 28 },
      { size: 'L', stock: 22 },
      { size: 'XL', stock: 12 },
    ],
    colors: [
      { name: 'Ivory', hex: '#FFFFF0', images: [] },
      { name: 'Sky Blue', hex: '#87CEEB', images: [] },
    ],
    featured: false,
    comingSoon: true,
  },
  {
    name: 'Titan Pants',
    description: 'Impeccably tailored trousers in a stretch-wool blend. Features a clean flat-front design with side-seam pockets and a tapered leg.',
    price: 3299,
    compareAtPrice: 3999,
    category: 'men' as const,
    type: 'pant' as const,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 12 },
      { size: 'M', stock: 20 },
      { size: 'L', stock: 18 },
      { size: 'XL', stock: 10 },
    ],
    colors: [
      { name: 'Charcoal', hex: '#36454F', images: [] },
      { name: 'Navy', hex: '#000080', images: [] },
    ],
    featured: true,
    comingSoon: true,
  },
  {
    name: 'Apex Overshirt',
    description: 'A structured overshirt in brushed twill with a chest pocket and snap buttons. Layer it over a tee for an elevated casual look.',
    price: 2799,
    category: 'men' as const,
    type: 'top' as const,
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
      'https://images.unsplash.com/photo-1608234807905-4466023792f5?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 14 },
      { size: 'M', stock: 22 },
      { size: 'L', stock: 20 },
      { size: 'XL', stock: 10 },
    ],
    colors: [
      { name: 'Camel', hex: '#C19A6B', images: [] },
      { name: 'Forest', hex: '#228B22', images: [] },
    ],
    featured: false,
    comingSoon: true,
  },

  // Women's products (6)
  {
    name: 'Solstice Kurta',
    description: 'An airy chanderi silk kurta with delicate gold zari accents. Relaxed A-line silhouette with side slits and three-quarter sleeves.',
    price: 3999,
    compareAtPrice: 4999,
    category: 'women' as const,
    type: 'kurta' as const,
    images: [
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80',
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 18 },
      { size: 'M', stock: 25 },
      { size: 'L', stock: 20 },
      { size: 'XL', stock: 12 },
    ],
    colors: [
      { name: 'Blush', hex: '#DE5D83', images: [] },
      { name: 'Sage', hex: '#B2AC88', images: [] },
    ],
    featured: true,
    comingSoon: true,
  },
  {
    name: 'Aurora Hoodie',
    description: 'A plush cropped hoodie in French terry cotton with an embroidered aurora motif on the back. Oversized fit with ribbed cuffs.',
    price: 2799,
    category: 'women' as const,
    type: 'hoodie' as const,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 22 },
      { size: 'M', stock: 30 },
      { size: 'L', stock: 25 },
      { size: 'XL', stock: 15 },
    ],
    colors: [
      { name: 'Lavender', hex: '#E6E6FA', images: [] },
      { name: 'Cream', hex: '#FFFDD0', images: [] },
    ],
    featured: false,
    comingSoon: true,
  },
  {
    name: 'Prism T-Shirt',
    description: 'A relaxed-fit organic cotton tee with a subtle prism-inspired print. Features a raw-edge hem and slightly cropped length.',
    price: 1599,
    category: 'women' as const,
    type: 'tshirt' as const,
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 35 },
      { size: 'M', stock: 40 },
      { size: 'L', stock: 30 },
      { size: 'XL', stock: 18 },
    ],
    colors: [
      { name: 'Dusty Rose', hex: '#DCAE96', images: [] },
      { name: 'Cloud', hex: '#F0F0F0', images: [] },
    ],
    featured: true,
    comingSoon: true,
  },
  {
    name: 'Elara Shirt',
    description: 'A breezy viscose shirt with a relaxed boyfriend cut. Features rolled-tab sleeves and a curved hem that pairs beautifully with everything.',
    price: 2299,
    compareAtPrice: 2999,
    category: 'women' as const,
    type: 'shirt' as const,
    images: [
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800&q=80',
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 20 },
      { size: 'M', stock: 28 },
      { size: 'L', stock: 24 },
      { size: 'XL', stock: 14 },
    ],
    colors: [
      { name: 'Pearl', hex: '#EAE0C8', images: [] },
      { name: 'Terracotta', hex: '#E2725B', images: [] },
    ],
    featured: false,
    comingSoon: true,
  },
  {
    name: 'Luna Pants',
    description: 'High-waisted wide-leg trousers in a fluid crepe fabric. Pleated front with invisible side-zip closure for a seamless look.',
    price: 3199,
    category: 'women' as const,
    type: 'pant' as const,
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 16 },
      { size: 'M', stock: 24 },
      { size: 'L', stock: 20 },
      { size: 'XL', stock: 10 },
    ],
    colors: [
      { name: 'Onyx', hex: '#353839', images: [] },
      { name: 'Sand', hex: '#C2B280', images: [] },
    ],
    featured: true,
    comingSoon: true,
  },
  {
    name: 'Celestia Top',
    description: 'A draped satin top with a cowl neckline and adjustable spaghetti straps. The perfect piece for an evening out or layered under a blazer.',
    price: 1999,
    compareAtPrice: 2499,
    category: 'women' as const,
    type: 'top' as const,
    images: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
    ],
    sizes: [
      { size: 'S', stock: 20 },
      { size: 'M', stock: 30 },
      { size: 'L', stock: 22 },
      { size: 'XL', stock: 12 },
    ],
    colors: [
      { name: 'Champagne', hex: '#F7E7CE', images: [] },
      { name: 'Midnight', hex: '#191970', images: [] },
    ],
    featured: false,
    comingSoon: true,
  },
];

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Seed endpoint is disabled in production' }, { status: 403 });
  }

  try {
    await connectDB();

    // Check if products already exist
    const existingCount = await Product.countDocuments();
    if (existingCount > 0) {
      return NextResponse.json(
        {
          message: `Database already has ${existingCount} products. Delete existing products first or use force=true query param.`,
          count: existingCount,
        },
        { status: 200 }
      );
    }

    const productsWithSlugs = SEED_PRODUCTS.map((product) => ({
      ...product,
      slug: slugify(product.name),
    }));

    const created = await Product.insertMany(productsWithSlugs);

    return NextResponse.json({
      message: `Successfully seeded ${created.length} products`,
      count: created.length,
      products: created.map((p) => ({ name: p.name, slug: p.slug, category: p.category })),
    });
  } catch (error) {
    console.error('GET /api/seed error:', error);
    return NextResponse.json(
      { error: 'Failed to seed database' },
      { status: 500 }
    );
  }
}

export async function POST() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Seed endpoint is disabled in production' }, { status: 403 });
  }

  try {
    await connectDB();

    // Force reseed: delete all and recreate
    await Product.deleteMany({});

    const productsWithSlugs = SEED_PRODUCTS.map((product) => ({
      ...product,
      slug: slugify(product.name),
    }));

    const created = await Product.insertMany(productsWithSlugs);

    return NextResponse.json({
      message: `Database reset and reseeded with ${created.length} products`,
      count: created.length,
      products: created.map((p) => ({ name: p.name, slug: p.slug, category: p.category })),
    });
  } catch (error) {
    console.error('POST /api/seed error:', error);
    return NextResponse.json(
      { error: 'Failed to seed database' },
      { status: 500 }
    );
  }
}
