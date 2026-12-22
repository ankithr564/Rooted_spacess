'use client'

import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Eyebrow, SiteShell } from '@/components/site-chrome'
import { useWhatsAppNumber } from '@/lib/use-whatsapp-number'
import { whatsappUrl } from '@/lib/whatsapp'
import { useSiteStore } from '@/lib/use-site-store'

export function ContactPage() {
  const { content, services, hydrated } = useSiteStore()
  const whatsappNumber = useWhatsAppNumber()
  const phoneHref = `tel:${content.phone.replace(/[^+\d]/g, '')}`

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const lines = [
      "Hello Rooted Spaces, I'd like to discuss my project.",
      '',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email')}`,
      `Property: ${data.get('property')}`,
      `Service: ${data.get('service')}`,
    ]
    if (data.get('budget')) lines.push(`Budget: ${data.get('budget')}`)
    lines.push('', String(data.get('message')).trim())
    window.location.assign(whatsappUrl(whatsappNumber, lines.join('\n')))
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
          <form method="post" className="contact-form" onSubmit={submit}>
            <h2>Project enquiry</h2>
            <div className="form-row">
              <label>
                Your name
                <input name="name" required minLength={2} maxLength={100} placeholder="Name" />
              </label>
              <label>
                Phone number
                <input
                  name="phone"
                  type="tel"
                  required
                  minLength={10}
                  maxLength={28}
                  autoComplete="tel"
                  title="Enter at least 10 digits, including the area code if applicable."
                  pattern={String.raw`(?=(?:[^0-9]*[0-9]){10})[0-9+\(\) \-]+`}
                  placeholder="+91"
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email address
                <input name="email" maxLength={254} type="email" required placeholder="you@example.com" />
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
                maxLength={4000}
                rows={4}
                placeholder="What are you hoping to make possible?"
              />
            </label>
            <button className="button button-green" type="submit" disabled={!hydrated}>
              Continue to WhatsApp <ArrowRight size={16} />
            </button>
            <p className="form-note">Review your enquiry in WhatsApp and tap Send to share it with the studio.</p>
          </form>
        </Reveal>
      </section>

    </SiteShell>
  )
}
