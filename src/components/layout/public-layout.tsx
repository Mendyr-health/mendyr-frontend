'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Heart } from 'lucide-react';
import { useWebsite } from '@/lib/website';
import { PUBLIC_NAV_LINKS } from '@/lib/constants';

export function PublicHeader() {
  const { tabs } = useWebsite();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    header.current?.querySelector<HTMLAnchorElement>('nav a')?.focus();
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="care-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
        >
          <Image src="/mendyr.png" alt="" width={36} height={36} priority />
          Mendyr
        </Link>
        <nav
          id="public-nav"
          aria-label="Main"
          className={`${open ? 'flex' : 'hidden'} bg-background border-border absolute inset-x-0 top-full max-h-[75dvh] flex-col overflow-y-auto border-b p-4 shadow-md lg:static lg:mx-auto lg:flex lg:min-w-0 lg:flex-row lg:overflow-x-auto lg:border-0 lg:bg-transparent lg:p-0 lg:whitespace-nowrap lg:shadow-none`}
        >
          {[...PUBLIC_NAV_LINKS, ...tabs].map((link) => (
            <Link
              key={link.label + link.href}
              href={link.href}
              aria-current={
                pathname === link.href ||
                (link.href === '/services' && pathname.startsWith('/services/'))
                  ? 'page'
                  : undefined
              }
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-primary aria-[current=page]:text-primary px-3 py-3 text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/register/patient"
            onClick={() => setOpen(false)}
            className="text-primary px-3 py-3 text-sm font-medium lg:hidden"
          >
            Get started
          </Link>
        </nav>
        <Link
          href="/login"
          onClick={() => setOpen(false)}
          className="ml-auto text-sm font-medium hover:underline lg:ml-0"
        >
          Sign In
        </Link>
        <Link
          href="/register/patient"
          className="care-start bg-gradient-primary hidden rounded-xl px-5 py-2.5 text-sm font-medium text-white lg:block"
        >
          Get started
        </Link>
        <button
          type="button"
          ref={menu}
          aria-label={open ? 'Close menu' : 'Menu'}
          aria-expanded={open}
          aria-controls="public-nav"
          onClick={() => setOpen(!open)}
          className="p-2 lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function PublicFooter() {
  const site = useWebsite();
  const footerLinks = {
    Services: [
      { label: 'Home Nursing', href: '/services/home-nursing' },
      { label: 'Elder Care', href: '/services/elder-care-support' },
      { label: 'Physiotherapy', href: '/services/physiotherapy' },
      { label: 'Post-Operative Care', href: '/services/post-operative-care' },
    ],
    Company: [
      { label: 'About Us', href: '/about' },
      { label: 'Become a Nurse', href: '/become-a-nurse' },
      ...site.tabs,
      { label: 'Contact', href: '/contact' },
    ],
  };

  return (
    <footer className="border-border bg-background border-t">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2 text-2xl font-semibold">
              <Image
                src="/mendyr.png"
                loading="eager"
                alt=""
                width={120}
                height={40}
                className="h-8 w-auto object-contain"
                style={{ width: 'auto' }}
              />
              Mendyr
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">{site.footer}</p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-foreground mb-4 text-sm font-semibold tracking-wider uppercase">
                {category}
              </h4>
              <ul className="space-y-4 md:space-y-3">
                {links.map((link) => (
                  <li key={link.label + link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary block py-1 text-base transition-colors md:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-border mt-12 flex flex-col items-center justify-between gap-6 border-t pt-8 md:flex-row md:gap-4">
          <p className="text-muted-foreground text-center text-sm md:text-left">
            © {new Date().getFullYear()} Mendyr. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-muted-foreground text-sm md:text-xs">
              Made with <Heart className="inline h-4 w-4 text-red-400 md:h-3 md:w-3" /> for better
              healthcare
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
