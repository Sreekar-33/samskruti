import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Subscriber from '@/models/Subscriber';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, source } = body;

    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await Subscriber.findOne({ email: normalizedEmail });

    if (existing) {
      return NextResponse.json(
        { message: 'You are already subscribed', alreadySubscribed: true },
        { status: 200 }
      );
    }

    await Subscriber.create({
      email: normalizedEmail,
      source: source || 'homepage',
    });

    return NextResponse.json(
      { message: 'Successfully subscribed', alreadySubscribed: false },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/subscribe error:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe' },
      { status: 500 }
    );
  }
}
