import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import '@/styles/globals.css';
import Providers from '@/components/providers';
import { CartProvider } from '@/lib/cart-context';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CartDrawer } from '@/components/layout/cart-drawer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SAMSKRUTI | Where Heritage Meets the Future',
  description:
    'Discover SAMSKRUTI — a luxury Indian fashion brand blending centuries of heritage with modern streetwear and everyday fashion. Tops, kurtas, shirts, hoodies and more.',
  keywords: [
    'luxury fashion',
    'Indian fashion',
    'modern kurtas',
    'designer streetwear',
    'heritage fashion',
    'fusion fashion',
    'samskruti',
  ],
  openGraph: {
    title: 'SAMSKRUTI | Where Heritage Meets the Future',
    description:
      'Luxury Indian fashion brand blending heritage with modern design.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-[#0A0A0A] text-[#F5F0E8] antialiased overflow-x-hidden">
        <CartProvider>
          <Providers>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <CartDrawer />
          </Providers>
        </CartProvider>
      </body>
    </html>
  );
}
