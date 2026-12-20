'use client'

import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Eyebrow, SiteShell, ToastBanner } from '@/components/site-chrome'
import { STORAGE_KEYS, type Enquiry } from '@/lib/site-data'
import { readStored, useSiteStore, writeStored } from '@/lib/use-site-store'

export function ContactPage() {
  const { content, services } = useSiteStore()
  const [toast, setToast] = useState('')
  const phoneHref = `tel:${content.phone.replace(/[^+\d]/g, '')}`

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 4200)
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const enquiry: Enquiry = {
      id: crypto.randomUUID(),
      name: String(form.get('name')),
      email: String(form.get('email')),
      phone: String(form.get('phone')),
      property: String(form.get('property')),
      service: String(form.get('service')),
      budget: String(form.get('budget')),
      message: String(form.get('message')),
      date: new Date().toISOString(),
      status: 'New',
    }
    const current = readStored<Enquiry[]>(STORAGE_KEYS.enquiries, [])
    writeStored(STORAGE_KEYS.enquiries, [enquiry, ...current])
    e.currentTarget.reset()
    notify('Thank you. Your enquiry has been saved and our studio will be in touch.')
  }

  return (
    <SiteShell>
      <section className="contact-section section-pad" id="contact">
        <Reveal className="contact-info">
          <Eyebrow>Contact the studio</Eyebrow>
          <h1>
            Start your
            <br />
            <em>conversation.</em>
          </h1>
          <p>
            Tell us a little about your space, timeline and requirements. We&apos;ll arrange a
            first call and site visit.
          </p>
          <a className="contact-detail" href={phoneHref}>
            <Phone size={17} /> {content.phone}
          </a>
          <a className="contact-detail" href={`mailto:${content.email}`}>
            <Mail size={17} /> {content.email} <ArrowUpRight size={15} />
          </a>
          <a
            className="contact-address"
            target="_blank"
            rel="noreferrer"
            href={`https://maps.google.com/?q=${encodeURIComponent(content.address)}`}
          >
            <MapPin size={16} />
            <span>
              <b>OFFICE / FACTORY</b>
              <br />
              {content.address}
            </span>
            <ArrowUpRight size={14} />
          </a>
          <div className="contact-socials">
            {[
              { label: 'Instagram', url: content.instagramUrl },
              { label: 'Facebook', url: content.facebookUrl },
            ].filter(({ url }) => /^https:\/\//i.test(url)).map(({ label, url }) => (
              <a key={label} className="text-link" href={url} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form className="contact-form" onSubmit={submit}>
            <h2>Project enquiry</h2>
            <div className="form-row">
              <label>
                Your name
                <input name="name" required minLength={2} placeholder="Name" />
              </label>
              <label>
                Phone number
                <input
                  name="phone"
                  type="tel"
                  required
                  pattern="[0-9+()\s-]{8,18}"
                  placeholder="+91"
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email address
                <input name="email" type="email" required placeholder="you@example.com" />
              </label>
              <label>
                Property type
                <select name="property" required defaultValue="">
                  <option value="" disabled>
                    Select one
                  </option>
                  <option>Apartment</option>
                  <option>Individual villa</option>
                  <option>Renovation</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>
                Service you need
                <select name="service" required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.filter(s => s.published).map(s => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                  <option>Other / not sure yet</option>
                </select>
              </label>
              <label>
                Approx. budget
                <select name="budget" defaultValue="">
                  <option value="" disabled>
                    Select a range
                  </option>
                  <option>Under ₹15 lakh</option>
                  <option>₹15–30 lakh</option>
                  <option>₹30–50 lakh</option>
                  <option>₹50 lakh+</option>
                  <option>Let&apos;s discuss</option>
                </select>
              </label>
            </div>
            <label className="full-label">
              A little about your project
              <textarea
                name="message"
                required
                minLength={10}
                rows={4}
                placeholder="What are you hoping to make possible?"
              />
            </label>
            <button className="button button-green" type="submit">
              Send an enquiry <ArrowRight size={16} />
            </button>
            <p className="form-note">
              Frontend-only site: enquiries are saved locally in this browser and appear in Studio
              Admin.
            </p>
          </form>
        </Reveal>
      </section>

      <ToastBanner message={toast} />
    </SiteShell>
  )
}
