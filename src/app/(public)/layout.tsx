import './public.css';
import { WebsiteProvider } from '@/lib/website';
import { PublicHeader, PublicFooter } from '@/components/layout/public-layout';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <WebsiteProvider>
      <div className="care-site">
        <PublicHeader />
        <main className="min-h-[100svh]">{children}</main>
        <PublicFooter />
      </div>
    </WebsiteProvider>
  );
}
