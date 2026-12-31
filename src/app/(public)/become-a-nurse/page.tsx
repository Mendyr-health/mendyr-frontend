'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Clock, IndianRupee, Shield, Heart, Star } from 'lucide-react';
import { CareBenefits } from '@/components/layout/care-benefits';
import Image from 'next/image';

export default function BecomeANursePage() {
  const benefits = [
    {
      title: 'Flexible Schedule',
      photo: 'care-visit',
      description: 'Set your own working hours and availability. Work when it suits you best.',
      icon: <Clock className="text-primary h-5 w-5" />,
    },
    {
      title: 'Competitive Pay',
      photo: 'care-plan',
      description: 'See the payout for each visit before you commit to a booking.',
      icon: <IndianRupee className="text-primary h-5 w-5" />,
    },
    {
      title: 'Verified Platform',
      photo: 'care-team',
      description:
        'Join a trusted platform that values and verifies every healthcare professional.',
      icon: <Shield className="text-primary h-5 w-5" />,
    },
    {
      title: 'Meaningful Work',
      photo: 'home-care',
      description:
        "Make a real difference in patients' lives by delivering care right to their homes.",
      icon: <Heart className="text-primary h-5 w-5" />,
    },
    {
      title: 'Professional Growth',
      photo: 'nurses',
      description:
        'Access training resources, certifications, and a community of healthcare peers.',
      icon: <Star className="text-primary h-5 w-5" />,
    },
  ];

  const requirements = [
    'Valid nursing degree or healthcare certification',
    'Minimum 1 year of professional experience',
    'Government-issued ID (Aadhaar card)',
    'Clean background check',
    'Willingness to undergo verification',
    'Compassion and dedication to patient care',
  ];

  return (
    <div>
      <section className="care-intro">
        <div>
          <p className="care-label">Nursing careers</p>
          <h1>
            Join the <em>Mendyr team</em>
          </h1>
          <p>Set your schedule and provide care in patients’ homes.</p>
          <Link href="/register/nurse" className="care-action">
            Apply now <ArrowRight size={18} />
          </Link>
        </div>
        <Image src="/nurses.webp" width={900} height={600} priority alt="" />
      </section>
      <CareBenefits
        label="Working with us"
        heading={
          <>
            Why choose <em>Mendyr?</em>
          </>
        }
        items={benefits}
      />
      {/* Requirements */}
      <section className="bg-background px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-foreground mb-12 text-center font-[family-name:var(--font-outfit)] text-3xl font-bold">
            Requirements
          </h2>
          <div className="bg-glass rounded-2xl p-8">
            <ul className="space-y-4">
              {requirements.map((req, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="text-primary mt-0.5 h-5 w-5 shrink-0" />
                  <span className="text-muted-foreground">{req}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/register/nurse"
              className="bg-gradient-primary inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90"
            >
              Start Your Application <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
