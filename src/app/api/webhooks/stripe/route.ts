import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { connectDB } from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { generateOrderId } from '@/lib/utils';
import Stripe from 'stripe';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;
  if (!WEBHOOK_SECRET) {
    console.error('STRIPE_WEBHOOK_SECRET is not set');
    return NextResponse.json(
      { error: 'Webhook secret not configured' },
      { status: 500 }
    );
  }

  let event: Stripe.Event;

  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      );
    }

    event = getStripe().webhooks.constructEvent(body, signature, WEBHOOK_SECRET);
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session);
        break;
      }
      default:
        // Unhandled event type — acknowledge receipt
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error(`Error handling webhook event ${event.type}:`, error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  await connectDB();

  // Parse items from metadata
  const itemsMeta = session.metadata?.items;
  if (!itemsMeta) {
    console.error('No items metadata found in session:', session.id);
    return;
  }

  const cartItems: {
    productId: string;
    quantity: number;
    size: string;
    color: string;
  }[] = JSON.parse(itemsMeta);

  // Fetch products for order line items
  const productIds = cartItems.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: productIds } }).lean();
  const productMap = new Map(
    products.map((p) => [p._id.toString(), p])
  );

  const orderItems = cartItems.map((item) => {
    const product = productMap.get(item.productId);
    return {
      productId: item.productId,
      name: product?.name || 'Unknown Product',
      size: item.size,
      color: item.color,
      quantity: item.quantity,
      price: product?.price || 0,
      image: product?.images?.[0] || '',
    };
  });

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = (session.total_details?.amount_shipping ?? 0) / 100;
  const tax = (session.total_details?.amount_tax ?? 0) / 100;
  const total = (session.amount_total ?? 0) / 100;

  // Extract shipping address from Stripe
  const stripeAddress = session.shipping_details?.address;
  const customerName = session.shipping_details?.name || session.customer_details?.name || '';
  const customerEmail = session.customer_details?.email || '';
  const customerPhone = session.customer_details?.phone || '';

  const order = await Order.create({
    orderId: generateOrderId(),
    items: orderItems,
    shippingAddress: {
      name: customerName,
      email: customerEmail,
      phone: customerPhone,
      line1: stripeAddress?.line1 || '',
      line2: stripeAddress?.line2 || '',
      city: stripeAddress?.city || '',
      state: stripeAddress?.state || '',
      pincode: stripeAddress?.postal_code || '',
      country: stripeAddress?.country || 'India',
    },
    status: 'confirmed',
    stripePaymentId: session.payment_intent as string,
    subtotal,
    shipping,
    tax,
    total,
  });

  console.log('Order created:', order.orderId);
}
