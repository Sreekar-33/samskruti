import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import { getStripe } from '@/lib/stripe';
import Product from '@/models/Product';

interface CheckoutItem {
  productId: string;
  quantity: number;
  size: string;
  color: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items } = body as { items: CheckoutItem[] };

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Items array is required and must not be empty' },
        { status: 400 }
      );
    }

    // Validate product IDs
    for (const item of items) {
      if (!mongoose.Types.ObjectId.isValid(item.productId)) {
        return NextResponse.json(
          { error: `Invalid product ID: ${item.productId}` },
          { status: 400 }
        );
      }
    }

    await connectDB();

    // Fetch all products in one query
    const productIds = items.map((item) => item.productId);
    const products = await Product.find({ _id: { $in: productIds } }).lean();

    const productMap = new Map(
      products.map((p) => [p._id.toString(), p])
    );

    // Build Stripe line items and validate
    const lineItems: {
      price_data: {
        currency: string;
        product_data: {
          name: string;
          description: string;
          images: string[];
        };
        unit_amount: number;
      };
      quantity: number;
    }[] = [];

    let subtotal = 0;

    for (const item of items) {
      const product = productMap.get(item.productId);

      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 404 }
        );
      }

      if (item.quantity < 1 || item.quantity > 10) {
        return NextResponse.json(
          { error: `Invalid quantity for ${product.name}. Must be between 1 and 10.` },
          { status: 400 }
        );
      }

      const unitAmount = Math.round(product.price * 100); // Stripe expects paise
      subtotal += product.price * item.quantity;

      lineItems.push({
        price_data: {
          currency: 'inr',
          product_data: {
            name: product.name,
            description: `Size: ${item.size} | Color: ${item.color}`,
            images: product.images.slice(0, 1),
          },
          unit_amount: unitAmount,
        },
        quantity: item.quantity,
      });
    }

    // Calculate shipping (free above 2999)
    const shipping = subtotal >= 2999 ? 0 : 149;

    const origin = request.nextUrl.origin;

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: lineItems,
      ...(shipping > 0 && {
        shipping_options: [
          {
            shipping_rate_data: {
              type: 'fixed_amount',
              fixed_amount: { amount: shipping * 100, currency: 'inr' },
              display_name: 'Standard Shipping',
              delivery_estimate: {
                minimum: { unit: 'business_day', value: 5 },
                maximum: { unit: 'business_day', value: 7 },
              },
            },
          },
        ],
      }),
      metadata: {
        orderItems: JSON.stringify(
          items.map((item) => ({
            p: item.productId,
            q: item.quantity,
            s: item.size,
            c: item.color,
          }))
        ).slice(0, 500),
        itemCount: String(items.length),
      },
      shipping_address_collection: {
        allowed_countries: ['IN'],
      },
      phone_number_collection: {
        enabled: true,
      },
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (error) {
    console.error('POST /api/checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
