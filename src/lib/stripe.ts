import Stripe from 'stripe';
import { loadStripe, Stripe as StripeClient } from '@stripe/stripe-js';

function getStripeInstance() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      'Please define the STRIPE_SECRET_KEY environment variable inside .env.local'
    );
  }
  return new Stripe(key, {
    apiVersion: '2025-02-24.acacia',
  });
}

// Lazy init — only created when actually called, not at import time
let _stripe: Stripe | null = null;
export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = getStripeInstance();
  }
  return _stripe;
}

let stripePromise: Promise<StripeClient | null> | null = null;

export function getStripePromise(): Promise<StripeClient | null> {
  if (!stripePromise) {
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!key) {
      throw new Error(
        'Please define the NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY environment variable'
      );
    }
    stripePromise = loadStripe(key);
  }
  return stripePromise;
}
