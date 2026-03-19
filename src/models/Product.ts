import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProductSize {
  size: string;
  stock: number;
}

export interface IProductColor {
  name: string;
  hex: string;
  images: string[];
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: 'men' | 'women';
  type: 'top' | 'kurta' | 'shirt' | 'pant' | 'tshirt' | 'hoodie';
  images: string[];
  sizes: IProductSize[];
  colors: IProductColor[];
  featured: boolean;
  comingSoon: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSizeSchema = new Schema<IProductSize>(
  {
    size: { type: String, required: true },
    stock: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const ProductColorSchema = new Schema<IProductColor>(
  {
    name: { type: String, required: true },
    hex: { type: String, required: true },
    images: { type: [String], default: [] },
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number },
    category: {
      type: String,
      required: true,
      enum: ['men', 'women'],
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['top', 'kurta', 'shirt', 'pant', 'tshirt', 'hoodie'],
      index: true,
    },
    images: {
      type: [String],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'At least one image is required.',
      },
    },
    sizes: { type: [ProductSizeSchema], default: [] },
    colors: { type: [ProductColorSchema], default: [] },
    featured: { type: Boolean, default: false },
    comingSoon: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
