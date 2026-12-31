'use client';
import { useWebsite } from '@/lib/website';
import Image from 'next/image';
import { Heart, Target, Eye } from 'lucide-react';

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

export default function AboutContent() {
  const site = useWebsite();
  return (
    <div>
      {/* Hero */}
      <section className="care-intro">
        <div>
          <p className="care-label">Our story</p>
          <h1>
            About <em>Mendyr</em>
          </h1>
          <p>{site.about}</p>
        </div>
        <Image src="/care-team.webp" width={900} height={600} priority alt="" />
      </section>
      <section className="care-principles">
        {[
          { title: 'Our mission', text: site.mission, Icon: Target },
          { title: 'Our vision', text: site.vision, Icon: Eye },
          { title: 'Our values', text: site.values, Icon: Heart },
        ].map(({ title, text, Icon }) => (
          <div key={title}>
            <Icon />
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>
      {/* Founding team */}
      {!site.hidden.includes('founders') && (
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
                Four founders, one shared vision: making trusted, compassionate healthcare
                accessible at home.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {founders.map((founder) => (
                <a
                  key={founder.name}
                  href={founder.linkedin}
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
      )}
    </div>
  );
}
