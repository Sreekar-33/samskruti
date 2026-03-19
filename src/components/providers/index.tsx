'use client';

import { type ReactNode } from 'react';
import GSAPProvider from '@/components/providers/gsap-provider';
import SmoothScrollProvider from '@/components/providers/smooth-scroll-provider';
import PageTransitionProvider from '@/components/providers/page-transition-provider';
import CustomCursor from '@/components/ui/custom-cursor';

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <GSAPProvider>
      <SmoothScrollProvider>
        <PageTransitionProvider>
          {children}
        </PageTransitionProvider>
      </SmoothScrollProvider>
      <CustomCursor />
    </GSAPProvider>
  );
}
