'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Clock, HeartHandshake } from 'lucide-react';
import { Carousel, CarouselItem } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

const PATIENT_FEATURES = [
  {
    icon: HeartHandshake,
    title: 'Premium Care',
    desc: 'Top-tier healthcare delivered directly to your home.',
  },
  { icon: Clock, title: 'On-Demand', desc: 'Book verified nurses for your preferred time window.' },
  {
    icon: ShieldCheck,
    title: 'Verified Pros',
    desc: 'All caregivers are thoroughly vetted and background-checked.',
  },
];

export default function HomePage() {
  return (
    <div className="pt-safe pb-safe bg-background flex min-h-[100svh] w-full flex-col items-center">
      <div className="flex w-full flex-none flex-col items-center px-8 pt-12 pb-8 text-center">
        <Image
          src="/mendyr.png"
          alt="Mendyr Logo"
          width={140}
          height={46}
          loading="eager"
          className="mb-6 h-10 w-auto object-contain"
        />
        <h1 className="text-foreground mb-3 font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight">
          Mendyr
        </h1>
        <p className="text-muted-foreground max-w-xs">Healthcare that comes home to you.</p>
      </div>

      <div className="flex min-h-0 w-full flex-1 flex-col justify-center">
        <Carousel className="w-full">
          {PATIENT_FEATURES.map((feature, i) => (
            <CarouselItem key={i}>
              <Card className="bg-card border-border/50 h-full shadow-sm transition-all">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="bg-primary/10 text-primary rounded-2xl p-3">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-outfit text-lg font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </Carousel>
      </div>

      <div className="mt-auto w-full max-w-sm space-y-3 px-6 pb-12">
        <Link
          href="/register/patient"
          className="from-primary to-primary/80 shadow-primary/20 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r text-base font-semibold text-white shadow-lg transition-all hover:opacity-90 active:scale-[0.98]"
        >
          Get Started
          <ArrowRight className="h-5 w-5" />
        </Link>
        <Link
          href="/login"
          className="border-border text-foreground hover:bg-muted flex h-14 w-full items-center justify-center rounded-xl border-2 text-base font-semibold transition-all active:scale-[0.98]"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
