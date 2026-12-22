'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Eyebrow, SectionHead, SiteShell } from '@/components/site-chrome'
import { useSiteStore } from '@/lib/use-site-store'

export function ServicesPage() {
  const { services } = useSiteStore()
  const visibleServices = services.filter(s => s.published)

  return (
    <SiteShell>
      <section className="services-banner">
        <img src="/catalogue/service-modular-kitchen.jpg" alt="Modular kitchen crafted by Rooted Spaces" />
        <div className="services-banner-copy">
          <Eyebrow light>What we do</Eyebrow>
          <h1>Complete interiors,<br />one <em>accountable</em> team.</h1>
          <p>From civil changes and precision factory carpentry to lighting, pooja units and final styling.</p>
        </div>
      </section>

      <section className="services-section section-pad">
        <Reveal className="section-top">
          <SectionHead
            label="OUR SERVICES"
            title="Spaces made for living."
            text="Built in our own factory in Jakkur, Yelahanka for consistent finish and quality control."
          />
          <Link href="/contact" className="text-link desktop-only">
            Talk through your plans <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="services-grid">
          {visibleServices.map((service, i) => (
            <Reveal key={service.id} delay={Math.min(i * 60, 360)}>
              <Link href="/contact" className="service-card">
                <div className="service-photo">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="service-index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="service-arrow"><ArrowUpRight size={18} /></span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-link">Enquire about this service <ArrowRight size={14} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="quote-section">
        <Reveal>
          <h2>Have a floor plan ready?</h2>
          <p className="quote-sub">
            Share your layout and scope with us for an itemised, transparent quotation.
          </p>
          <div className="center-actions">
            <Link className="button button-ivory" href="/contact">
              Book a consultation <ArrowRight size={16} />
            </Link>
            <Link className="text-link light-link" href="/projects">
              Browse our work <ArrowUpRight size={15} />
            </Link>
          </div>
        </Reveal>
      </section>
    </SiteShell>
  )
}
