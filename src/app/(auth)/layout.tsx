import './auth.css';
import Link from 'next/link';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[100svh] w-full flex-col lg:flex-row">
      <aside className="auth-portrait">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start rounded-full bg-white/95 px-4 py-2 text-xl font-semibold tracking-tight shadow-sm"
        >
          <Image src="/mendyr.png" alt="" width={34} height={34} /> Mendyr
        </Link>
        <h2>
          Healthcare that <em>comes home.</em>
        </h2>
      </aside>

      {/* Right Panel — Form */}
      <div className="auth-fields flex flex-1 items-center justify-center px-6 md:px-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="mb-8 flex items-center justify-center gap-2 text-xl font-semibold lg:hidden"
          >
            <Image
              src="/mendyr.png"
              alt=""
              width={120}
              height={40}
              loading="eager"
              className="h-8 w-auto object-contain"
              style={{ width: 'auto' }}
            />
            Mendyr
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
