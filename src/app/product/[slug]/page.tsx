import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { connectDB } from '@/lib/db';
import Product from '@/models/Product';
import ProductDetail, {
  type SerializedProduct,
} from '@/components/product/product-detail';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface PageProps {
  params: Promise<{ slug: string }>;
}

/* ------------------------------------------------------------------ */
/*  Data helper                                                        */
/* ------------------------------------------------------------------ */

async function getProduct(slug: string): Promise<SerializedProduct | null> {
  await connectDB();
  const doc = await Product.findOne({ slug }).lean();
  if (!doc) return null;

  // Serialize the Mongoose lean document for client consumption.
  // JSON round-trip strips ObjectId, Date, etc. to plain strings/numbers.
  return JSON.parse(JSON.stringify(doc)) as SerializedProduct;
}

/* ------------------------------------------------------------------ */
/*  Dynamic Metadata                                                   */
/* ------------------------------------------------------------------ */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: 'Product Not Found — Samskruti' };
  }

  return {
    title: `${product.name} — Samskruti`,
    description:
      product.description ||
      `Shop ${product.name} from Samskruti's luxury fashion collection.`,
    openGraph: {
      title: `${product.name} — Samskruti`,
      description:
        product.description ||
        `Shop ${product.name} from Samskruti's luxury fashion collection.`,
      images: product.images[0] ? [product.images[0]] : [],
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
