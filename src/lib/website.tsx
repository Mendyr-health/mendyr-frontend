'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { z } from 'zod';
import { apiFetch } from './api-client';

const defaults = {
  headline: 'Healthcare That Comes Home to You',
  intro:
    'Mendyr connects you with verified nurses and caregivers for professional healthcare services delivered right to your doorstep.',
  footer:
    'Connecting patients with verified nurses and caregivers for professional at-home healthcare services.',
  email: 'team@mendyr.app',
  phone: '+91 (800) 000-0000',
  location: 'India',
  background: '',
  image: '',
  about:
    "We're on a mission to make quality healthcare accessible to everyone, right in the comfort of their homes.",
  mission:
    'To bridge the gap between patients and quality healthcare by providing a trusted platform that connects families with verified, compassionate healthcare professionals for at-home care.',
  vision:
    'A world where every person has access to professional healthcare services without leaving their home. We envision a future where home-based care is the standard, not the exception.',
  values:
    'Trust, transparency, compassion, and excellence guide everything we do. We believe in putting patients first while empowering healthcare professionals to do their best work.',
};
const text = z.string().trim().min(1).max(1000);
const https = z
  .string()
  .url()
  .regex(/^https:\/\/[^/\s\\][^\s\\]*$/);
const website = z.object({
  ...(Object.fromEntries(Object.keys(defaults).map((key) => [key, text])) as Record<
    keyof typeof defaults,
    typeof text
  >),
  background: z.string().regex(/^$|^#[a-f0-9]{6}$/i),
  image: z.union([z.literal(''), https]),
  email: z.string().regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/),
  tabs: z
    .array(
      z.object({ label: text, href: z.union([https, z.string().regex(/^\/(?!\/)[^\\\s]*$/)]) }),
    )
    .max(5)
    .default([]),
  testimonials: z
    .array(z.object({ quote: text, author: text }))
    .max(30)
    .default([]),
  faqs: z
    .array(z.object({ q: text, a: text }))
    .max(50)
    .default([]),
  hidden: z.array(z.string()).default([]),
});
const fallback = website.parse(defaults);
const WebsiteContext = createContext(fallback);
export function contactEmailUrl(email: string) {
  // Keep the address separator while escaping any URL delimiters in the local part.
  return 'mailto:' + email.split('@').map(encodeURIComponent).join('@');
}

export function useWebsite() {
  return useContext(WebsiteContext);
}

export function WebsiteProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState(fallback);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await apiFetch('/api/v1/configs/app?platform=web', {
          credentials: 'omit',
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) return;
        const body = await response.json();
        const config = (body.data ?? body).configs?.['app.website'];
        const result = website.safeParse({ ...defaults, ...config });
        if (result.success && !controller.signal.aborted) setSite(result.data);
      } catch {
        // Static export and offline visitors use the bundled copy.
      }
    }
    void load();
    return () => controller.abort();
  }, []);
  return (
    <WebsiteContext.Provider value={site}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </WebsiteContext.Provider>
  );
}
