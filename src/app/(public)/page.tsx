'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  Users,
  Activity,
  Stethoscope,
  Wrench,
  AlertTriangle,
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
  Star,
} from 'lucide-react';
import {
  Spotlight,
  TextGenerateEffect,
  BackgroundBeams,
  MovingBorder,
  BentoGrid,
  BentoGridItem,
  SparklesBackground,
  ThreeDCard,
  LampEffect,
  InfiniteMovingCards,
} from '@/components/aceternity';
import { useWebsite } from '@/lib/website';
import { HEALTHCARE_SERVICES, FAQ_ITEMS, CONTACT_EMAIL } from '@/lib/constants';
import { apiFetch } from '@/lib/api-client';

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="h-6 w-6" />,
  Users: <Users className="h-6 w-6" />,
  Activity: <Activity className="h-6 w-6" />,
  Stethoscope: <Stethoscope className="h-6 w-6" />,
  Wrench: <Wrench className="h-6 w-6" />,
  AlertTriangle: <AlertTriangle className="h-6 w-6" />,
};

// ─── Hero Section ────────────────────────────────

function HeroSection() {
  const site = useWebsite();
  return (
    <section
      style={{
        backgroundColor: site.background || undefined,
        backgroundImage: site.image ? 'url("' + encodeURI(site.image) + '")' : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden py-12"
    >
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="var(--color-primary)" />
      <BackgroundBeams />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary mb-6 inline-flex items-center gap-2 text-sm font-medium hover:underline"
        >
          <Star className="h-4 w-4" />
          <a href="#waitlist">Join the waitlist</a>
        </motion.div>

        <h1>
          <TextGenerateEffect
            key={site.headline}
            words={site.headline}
            className="text-foreground mx-auto max-w-4xl font-[family-name:var(--font-outfit)] text-[clamp(2rem,8vw,5rem)] leading-[1.05] font-bold tracking-tight"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-muted-foreground mx-auto mt-6 max-w-2xl px-2 text-base leading-relaxed sm:text-lg md:text-xl"
        >
          {site.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/register/patient"
            className="group bg-gradient-primary flex w-full min-w-[220px] items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold text-white transition-all hover:opacity-90 sm:w-auto sm:text-lg"
          >
            Get Started
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <MovingBorder as="div" containerClassName="cursor-pointer">
            <Link
              href="/become-a-nurse"
              className="text-foreground flex w-full items-center gap-2 px-4 py-1 text-lg font-semibold sm:w-auto"
            >
              Become a Nurse
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MovingBorder>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-16"
        >
          <InfiniteMovingCards
            speed="slow"
            items={[
              { text: 'Verified Nurses', icon: <ShieldCheck className="text-primary h-4 w-4" /> },
              { text: 'Background Checked', icon: <Eye className="text-primary h-4 w-4" /> },
              {
                text: 'Transparent Pricing',
                icon: <DollarSign className="text-primary h-4 w-4" />,
              },
              { text: 'Home-Based Care', icon: <Home className="text-primary h-4 w-4" /> },
              { text: 'Emergency Support', icon: <Phone className="text-primary h-4 w-4" /> },
              { text: '24/7 Availability', icon: <CheckCircle className="text-primary h-4 w-4" /> },
            ]}
          />
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services Section ────────────────────────────

function ServicesSection() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-foreground font-[family-name:var(--font-outfit)] text-3xl font-bold md:text-4xl">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-2xl">
            Comprehensive healthcare services delivered to your home by verified professionals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HEALTHCARE_SERVICES.map((service, idx) => (
            <ThreeDCard key={service.slug}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href={`/services/${service.slug}`} className="block">
                  <div className="bg-glass hover:border-primary/30 group h-full rounded-2xl p-6 transition-colors">
                    <div className="bg-primary/10 text-primary mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110">
                      {iconMap[service.icon]}
                    </div>
                    <h3 className="text-foreground mb-2 text-lg font-semibold">{service.name}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
                      {service.shortDesc}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary text-xs font-medium">
                        {service.pricingRange}
                      </span>
                      <ArrowRight className="text-muted-foreground group-hover:text-primary h-4 w-4 transition-all group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            </ThreeDCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Mendyr Section ──────────────────────────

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
    <LampEffect className="py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-foreground mb-4 font-[family-name:var(--font-outfit)] text-3xl font-bold md:text-4xl"
        >
          Are You a <span className="text-gradient">Healthcare Professional</span>?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground mb-8 text-lg"
        >
          Join Mendyr&apos;s network of verified nurses and caregivers. Set your own schedule, earn
          competitive pay, and make a difference in patients&apos; lives.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <MovingBorder as="div" containerClassName="inline-block cursor-pointer" duration={4000}>
            <Link
              href="/register/nurse"
              className="text-foreground flex items-center gap-2 px-4 py-1 text-lg font-semibold"
            >
              Apply as a Nurse
              <ArrowRight className="h-5 w-5" />
            </Link>
          </MovingBorder>
        </motion.div>
      </div>
    </LampEffect>
  );
}

// ─── FAQ Section ─────────────────────────────────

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
    <SparklesBackground className="px-6 py-24">
      <div id="waitlist">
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
                Join Waitlist
              </button>
              {failed && (
                <p role="alert" className="w-full text-sm text-red-700">
                  Unable to join the waitlist. Please try again.
                </p>
              )}
            </motion.form>
          )}
        </div>
      </div>
    </SparklesBackground>
  );
}

// ─── Main Landing Page ───────────────────────────

export default function LandingPage() {
  const { hidden, testimonials } = useWebsite();
  return (
    <>
      <HeroSection />
      {!hidden.includes('services') && <ServicesSection />}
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
