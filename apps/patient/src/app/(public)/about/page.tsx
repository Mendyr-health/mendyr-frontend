import type { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Target, Eye, Users } from 'lucide-react';
import { LampEffect, BentoGrid, BentoGridItem } from '@/components/aceternity';

const founders = [
  {
    name: 'Kartik Rana',
    role: 'Co-founder',
    initials: 'KR',
    linkedin: 'https://www.linkedin.com/in/kartik-rana-41744b255/',
    image: 'https://unavatar.io/linkedin/kartik-rana-41744b255',
  },
  {
    name: 'Keshavendra',
    role: 'Co-founder',
    initials: 'K',
    linkedin: 'https://www.linkedin.com/in/keshavendra-798099140/',
    image: 'https://unavatar.io/linkedin/keshavendra-798099140',
  },
  {
    name: 'Nikhil X Rawat',
    role: 'Co-founder',
    initials: 'NR',
    linkedin: 'https://www.linkedin.com/in/nikhil-x-rawat/',
    image: 'https://unavatar.io/linkedin/nikhil-x-rawat',
  },
  { name: 'Founder 4', role: 'Co-founder', initials: 'F4', linkedin: undefined, image: undefined },
];

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Learn about Mendyr's mission to transform home healthcare in India through technology, trust, and compassion.",
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <LampEffect className="py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-foreground mb-4 font-[family-name:var(--font-outfit)] text-4xl font-bold md:text-5xl">
            About <span className="text-gradient">Mendyr</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We&apos;re on a mission to make quality healthcare accessible to everyone, right in the
            comfort of their homes.
          </p>
        </div>
      </LampEffect>

      {/* Mission / Vision / Values */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <BentoGrid>
            <BentoGridItem
              title="Our Mission"
              description="To bridge the gap between patients and quality healthcare by providing a trusted platform that connects families with verified, compassionate healthcare professionals for at-home care."
              icon={<Target className="text-primary h-5 w-5" />}
              className="md:col-span-2"
            />
            <BentoGridItem
              title="Our Vision"
              description="A world where every person has access to professional healthcare services without leaving their home. We envision a future where home-based care is the standard, not the exception."
              icon={<Eye className="text-primary h-5 w-5" />}
            />
            <BentoGridItem
              title="Our Values"
              description="Trust, transparency, compassion, and excellence guide everything we do. We believe in putting patients first while empowering healthcare professionals to do their best work."
              icon={<Heart className="text-primary h-5 w-5" />}
            />
            <BentoGridItem
              title="Our Team"
              description="Meet the four founders behind Mendyr, united by a shared goal — making healthcare more human and accessible."
              icon={<Users className="text-primary h-5 w-5" />}
              className="md:col-span-2"
            />
          </BentoGrid>
        </div>
      </section>

      {/* Founding team */}
      <section id="team" className="border-border border-t px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-primary mb-3 text-sm font-semibold tracking-[0.2em] uppercase">
              The people behind Mendyr
            </p>
            <h2 className="text-foreground mb-4 text-3xl md:text-4xl">
              Meet our <span className="text-gradient">founders</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Four founders, one shared vision: making trusted, compassionate healthcare accessible
              at home.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {founders.map((founder) => (
              <a
                key={founder.name}
                href={founder.linkedin ?? '#team'}
                target="_blank"
                rel="noreferrer"
                className="bg-glass group rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="bg-gradient-primary mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold text-white shadow-[0_8px_24px_rgba(5,17,242,0.2)]">
                  {founder.image ? (
                    <Image
                      src={founder.image}
                      alt={`${founder.name} LinkedIn profile`}
                      width={96}
                      height={96}
                      className="h-full w-full rounded-full object-cover"
                      unoptimized
                    />
                  ) : (
                    founder.initials
                  )}
                </div>
                <h3 className="text-foreground text-xl">{founder.name}</h3>
                <p className="text-primary mt-2 text-sm font-medium">{founder.role}</p>
                <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                  Building a better future for home healthcare with care, trust, and technology.
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
