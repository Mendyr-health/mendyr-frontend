'use client';

import { usePathname } from 'next/navigation';
import { PublicHeader, PublicFooter } from '@/components/layout/public-layout';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/') {
    return <>{children}</>;
  }

  return (
    <>
      <PublicHeader />
      <main className="min-h-[100svh]">{children}</main>
      <PublicFooter />
    </>
  );
}
