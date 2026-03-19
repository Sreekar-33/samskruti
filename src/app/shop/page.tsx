import { Suspense } from 'react';
import ShopContent from '@/components/shop/shop-content';

export const metadata = {
  title: 'Shop | SAMSKRUTI',
  description:
    'Shop the SAMSKRUTI collection — modern Indian fashion for men and women.',
};

export default function ShopPage() {
  return (
    <Suspense>
      <ShopContent />
    </Suspense>
  );
}
