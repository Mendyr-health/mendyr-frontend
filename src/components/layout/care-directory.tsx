'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Search, ArrowRight, LayoutGrid, List } from 'lucide-react';
import { HEALTHCARE_SERVICES } from '@/lib/constants';

export function CareDirectory({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState('');
  const [list, setList] = useState(false);
  const search = query.trim().toLowerCase();
  const services = HEALTHCARE_SERVICES.filter((service) =>
    [service.name, service.shortDesc, ...service.features].join(' ').toLowerCase().includes(search),
  );
  const Heading = compact ? 'h2' : 'h1';
  const Title = compact ? 'h3' : 'h2';
  return (
    <section id="services" className="care-directory">
      <div className="directory-heading">
        <div>
          <p className="care-label">Care at home</p>
          <Heading>
            Our <em>services</em>
          </Heading>
        </div>
        {compact ? (
          <Link href="/services" className="care-link">
            Explore all services <ArrowRight size={18} />
          </Link>
        ) : (
          <label className="care-search">
            <Search size={20} />
            <input
              aria-label="Search services"
              placeholder="Search services"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        )}
      </div>
      {!compact && (
        <div className="directory-tools">
          <span role="status">
            {services.length} {services.length === 1 ? 'service' : 'services'}
          </span>
          <div role="group" aria-label="Service layout">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      )}
      <div className={list ? 'care-list' : 'care-grid'}>
        {(compact ? services.slice(0, 3) : services).map((service) => (
          <Link className="care-card" href={'/services/' + service.slug} key={service.slug}>
            <div className="care-photo">
              <Image width={618} height={410} src={'/' + service.slug + '.webp'} alt="" />
            </div>
            <div className="care-info">
              <Title>{service.name}</Title>
              <p>{service.shortDesc}</p>
              {!compact && !list && (
                <ul>
                  {service.features.slice(0, 3).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}
              <div className="care-price">
                {service.pricingRange}
                <span>
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {compact && (
        <div className="more-care">
          {services.slice(3).map((service) => (
            <Link key={service.slug} href={'/services/' + service.slug}>
              <span>
                {service.name}
                <small>{service.pricingRange}</small>
              </span>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      )}
      {!services.length && (
        <div role="status" className="py-16 text-center">
          No services match your search.{' '}
          <button className="underline" onClick={() => setQuery('')}>
            Show all services
          </button>
        </div>
      )}
    </section>
  );
}
