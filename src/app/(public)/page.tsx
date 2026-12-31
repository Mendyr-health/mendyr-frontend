'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Eye,
  DollarSign,
  Home,
  Phone,
  ArrowRight,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Send,
  UserPlus,
  Bell,
  CalendarCheck,
  ArrowDown,
} from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/aceternity';
import { CareDirectory } from '@/components/layout/care-directory';
import { contactEmailUrl, useWebsite } from '@/lib/website';
import { FAQ_ITEMS, CONTACT_EMAIL } from '@/lib/constants';
import { apiFetch } from '@/lib/api-client';

function HeroSection() {
  const site = useWebsite();
  const [failedImage, setFailedImage] = useState('');
  const image = site.image !== failedImage ? site.image : '';
  const split = site.headline.lastIndexOf(' Home ');
  const next = site.hidden.includes('services') ? '#waitlist' : '#services';
  return (
    <section className="care-hero" style={{ backgroundColor: site.background || undefined }}>
      {(!site.background || image) && (
        <div className="care-portrait">
          <Image
            className="care-cover"
            src={image || '/home-care.webp'}
            onError={() => setFailedImage(image)}
            fill
            priority
            unoptimized
            alt=""
          />
          {!image && (
            <Image
              className="care-inset"
              src="/post-operative-care.webp"
              alt=""
              width={220}
              height={220}
            />
          )}
        </div>
      )}
      <div className="care-copy">
        <a className="care-label" href="#waitlist">
          <Image src="/care-pulse.svg" alt="" width={58} height={30} unoptimized />
          Join the waitlist
        </a>
        <h1>
          {split > 0 ? (
            <>
              {site.headline.slice(0, split)} <em>{site.headline.slice(split + 1)}</em>
            </>
          ) : (
            site.headline
          )}
        </h1>
        <p>{site.intro}</p>
        <div className="hero-links">
          <Link href="/register/patient" className="care-action">
            Get started <ArrowRight size={19} />
          </Link>
          <Link className="care-link" href="/become-a-nurse">
            Become a nurse
          </Link>
        </div>
      </div>
      <a className="care-scroll" href={next}>
        <ArrowDown size={16} />
        {next === '#services' ? 'Our services' : 'Waitlist'}
      </a>
    </section>
  );
}

function WhyMendyrSection() {
  const features = [
    {
      title: 'Verified & Vetted Nurses',
      description:
        'Every nurse undergoes thorough background checks, credential verification, and skill assessment.',
      icon: <ShieldCheck className="text-primary h-5 w-5" />,
    },
    {
      title: 'Background Checks',
      description:
        'Comprehensive Aadhaar verification, criminal record checks, and reference validation for your safety.',
      icon: <Eye className="text-primary h-5 w-5" />,
    },
    {
      title: 'Transparent Pricing',
      description:
        'No hidden charges. Clear pricing for every service with upfront cost estimates before booking.',
      icon: <DollarSign className="text-primary h-5 w-5" />,
    },
    {
      title: 'Home-Based Care',
      description:
        'Professional healthcare in the comfort of your home. No hospital visits, no waiting rooms.',
      icon: <Home className="text-primary h-5 w-5" />,
    },
    {
      title: 'Emergency Support',
      description:
        '24/7 emergency assistance with rapid response teams ready to provide critical care when needed.',
      icon: <Phone className="text-primary h-5 w-5" />,
      className: 'md:col-span-2',
    },
  ];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-foreground font-[family-name:var(--font-outfit)] text-3xl font-bold md:text-4xl">
            Why <span className="text-gradient">Mendyr</span>?
          </h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-2xl">
            We&apos;re building the most trusted home healthcare platform in India.
          </p>
        </motion.div>

        <BentoGrid>
          {features.map((feature, idx) => (
            <BentoGridItem
              key={idx}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              className={feature.className}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}

// ─── How It Works Section ────────────────────────

function HowItWorksSection() {
  const steps = [
    {
      title: 'Register',
      description: 'Create your free account as a patient or nurse in minutes.',
      icon: <UserPlus className="h-6 w-6" />,
    },
    {
      title: 'Join Waitlist',
      description: 'Get on our waitlist to be notified when services launch in your area.',
      icon: <Bell className="h-6 w-6" />,
    },
    {
      title: 'Get Notified',
      description: "We'll notify you as soon as Mendyr launches and services are available.",
      icon: <Send className="h-6 w-6" />,
    },
    {
      title: 'Book Services',
      description:
        'Browse verified healthcare professionals and book services at your convenience.',
      icon: <CalendarCheck className="h-6 w-6" />,
    },
  ];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-foreground font-[family-name:var(--font-outfit)] text-3xl font-bold md:text-4xl">
            How It <span className="text-gradient">Works</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="from-primary via-primary/20 absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b to-transparent md:left-1/2" />

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className={`relative flex items-center gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Step number */}
                <div className="bg-gradient-primary absolute left-8 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-sm font-bold text-white md:left-1/2">
                  {idx + 1}
                </div>

                {/* Content */}
                <div
                  className={`ml-20 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}
                >
                  <div className="bg-glass rounded-xl p-6">
                    <div
                      className={`mb-2 flex items-center gap-3 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}
                    >
                      <div className="text-primary">{step.icon}</div>
                      <h3 className="text-foreground text-lg font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Nurse CTA Section ───────────────────────────

function NurseCTASection() {
  return (
    <section className="care-recruit">
      <div>
        <h2>Are you a healthcare professional?</h2>
        <p>
          Join Mendyr’s network of nurses and caregivers. Choose your schedule and provide care in
          your community.
        </p>
      </div>
      <Link className="care-action" href="/register/nurse">
        Apply as a nurse <ArrowRight size={18} />
      </Link>
    </section>
  );
}

function FAQSection() {
  const { faqs, email } = useWebsite();
  const questions = faqs.length
    ? faqs.map(({ q, a }) => ({ question: q, answer: a }))
    : FAQ_ITEMS.map((item) => ({
        ...item,
        answer: item.answer.replace(CONTACT_EMAIL, () => email),
      }));
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-foreground font-[family-name:var(--font-outfit)] text-3xl font-bold md:text-4xl">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {questions.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-glass overflow-hidden rounded-xl"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
                aria-expanded={openIndex === idx}
              >
                <span className="text-foreground pr-4 font-medium">{faq.question}</span>
                {openIndex === idx ? (
                  <ChevronUp className="text-primary h-5 w-5 shrink-0" />
                ) : (
                  <ChevronDown className="text-muted-foreground h-5 w-5 shrink-0" />
                )}
              </button>
              <motion.div
                aria-hidden={openIndex !== idx}
                initial={false}
                animate={{
                  height: openIndex === idx ? 'auto' : 0,
                  opacity: openIndex === idx ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="text-muted-foreground px-6 pb-4 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Waitlist CTA Section ────────────────────────

function WaitlistSection() {
  const site = useWebsite();
  const [email, setEmail] = useState('');
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || pending) return;
    setPending(true);
    setFailed(false);
    try {
      const response = await apiFetch('/api/v1/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'landing' }),
      });
      if (response.ok) setSubmitted(true);
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  return (
    <section id="waitlist" className="care-wait px-6 py-24">
      <div>
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-foreground mb-4 font-[family-name:var(--font-outfit)] text-3xl font-bold md:text-4xl"
          >
            Be the First to <span className="text-gradient">Know</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mb-8"
          >
            Join our waitlist and get notified when Mendyr launches in your area.
          </motion.p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              role="status"
              className="text-success flex items-center justify-center gap-2"
            >
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">You&apos;re on the list! We&apos;ll be in touch.</span>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              onSubmit={handleSubmit}
              className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <input
                type="email"
                autoComplete="email"
                disabled={pending}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Waitlist email"
                placeholder="Enter your email"
                required
                className="bg-glass text-foreground placeholder:text-muted-foreground focus:ring-primary min-w-0 flex-1 rounded-xl px-5 py-3 text-sm focus:ring-2 focus:outline-none"
              />
              <button
                disabled={pending}
                type="submit"
                className="bg-gradient-primary flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4" />
                {pending ? 'Joining…' : 'Join Waitlist'}
              </button>
              {failed && (
                <p role="alert" className="w-full text-sm text-red-700">
                  Unable to join the waitlist. Please retry or{' '}
                  <a
                    className="underline"
                    href={`${contactEmailUrl(site.email)}?subject=Waitlist%20request`}
                  >
                    email us
                  </a>
                  .
                </p>
              )}
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Main Landing Page ───────────────────────────

export default function LandingPage() {
  const { hidden, testimonials } = useWebsite();
  return (
    <>
      <HeroSection />
      {!hidden.includes('services') && <CareDirectory compact />}
      {!hidden.includes('benefits') && <WhyMendyrSection />}
      {!hidden.includes('steps') && <HowItWorksSection />}
      {!hidden.includes('recruitment') && <NurseCTASection />}
      {testimonials.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="mb-8 text-center text-3xl font-bold">Testimonials</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map(({ quote, author }, i) => (
              <figure key={i} className="rounded-xl border p-6">
                <blockquote>“{quote}”</blockquote>
                <figcaption className="mt-4 font-semibold">{author}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      {!hidden.includes('faq') && <FAQSection />}
      <WaitlistSection />
    </>
  );
}
