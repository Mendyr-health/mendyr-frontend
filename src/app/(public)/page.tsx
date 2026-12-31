'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  IndianRupee,
  Home,
  Phone,
  ArrowRight,
  CheckCircle,
  Plus,
  Send,
  UserPlus,
  Bell,
  CalendarCheck,
  ArrowDown,
} from 'lucide-react';
import { CareBenefits } from '@/components/layout/care-benefits';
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
        <div className="care-portrait" data-stock={image ? undefined : true}>
          <Image
            className="care-cover"
            src={image || '/home-care.webp'}
            onError={() => setFailedImage(image)}
            fill
            priority
            unoptimized
            alt=""
          />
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
  return (
    <CareBenefits
      label="For patients & families"
      heading={
        <>
          Why <em>Mendyr?</em>
        </>
      }
      items={[
        {
          title: 'Verified nurses',
          description:
            'We check nursing credentials, references and identity, and assess practical skills before a nurse joins Mendyr.',
          photo: 'care-team',
          icon: <ShieldCheck />,
        },
        {
          title: 'Upfront pricing',
          description: 'Compare price ranges by service and see an estimate before you book.',
          photo: 'care-plan',
          icon: <IndianRupee />,
        },
        {
          title: 'Care in familiar surroundings',
          description:
            'Choose home visits for everyday nursing, recovery after surgery or help with mobility.',
          photo: 'care-visit',
          icon: <Home />,
        },
        {
          title: 'Emergency support',
          description:
            'Find emergency assistance in the service directory. For an immediate emergency, contact local emergency services directly.',
          photo: 'emergency-assistance',
          icon: <Phone />,
        },
      ]}
    />
  );
}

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
    <section className="care-steps">
      <p className="care-label">Getting started</p>
      <h2>
        How it <em>works</em>
      </h2>
      <ol>
        {steps.map((step, i) => (
          <li key={step.title}>
            <div>
              {step.icon}
              <span>0{i + 1}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function NurseCTASection() {
  return (
    <section className="care-recruit">
      <Image src="/nurses.webp" width={900} height={600} alt="" />
      <div>
        <p className="care-label">For nurses</p>
        <h2>
          Care for people in <em>your community.</em>
        </h2>
        <p>Join Mendyr’s network of nurses and caregivers and choose your own schedule.</p>
        <Link className="care-action" href="/become-a-nurse">
          Explore nursing opportunities <ArrowRight size={18} />
        </Link>
      </div>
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
  return (
    <section className="care-faq">
      <div>
        <p className="care-label">Help centre</p>
        <h2>
          Common <em>questions</em>
        </h2>
        <Link href="/contact" className="care-link">
          Contact us <ArrowRight size={17} />
        </Link>
      </div>
      <div>
        {questions.map(({ question, answer }, i) => (
          <details key={i} name="public-faq">
            <summary>
              {question}
              <Plus size={20} aria-hidden />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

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
            Join the <em>waitlist</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mb-8"
          >
            Get an email when Mendyr launches in your area.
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
        <section className="care-quotes">
          <h2 className="mb-8">
            In their <em>words</em>
          </h2>
          <div className="quote-grid">
            {testimonials.map(({ quote, author }, i) => (
              <figure key={i} className="rounded-3xl bg-white p-8">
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
