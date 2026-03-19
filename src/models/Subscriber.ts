import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISubscriber extends Document {
  email: string;
  source: 'homepage' | 'product' | 'footer';
  subscribedAt: Date;
}

const SubscriberSchema = new Schema<ISubscriber>({
  email: { type: String, required: true, unique: true, index: true },
  source: {
    type: String,
    enum: ['homepage', 'product', 'footer'],
    default: 'homepage',
  },
  subscribedAt: { type: Date, default: Date.now },
});

const Subscriber: Model<ISubscriber> =
  mongoose.models.Subscriber ||
  mongoose.model<ISubscriber>('Subscriber', SubscriberSchema);

export default Subscriber;
