'use client'

import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Eyebrow, SectionHead, SiteShell } from '@/components/site-chrome'
import { differences } from '@/lib/site-data'
import { useSiteStore } from '@/lib/use-site-store'

export function AboutPage() {
  const { content, founders } = useSiteStore()
  const visibleFounders = founders.filter(f => f.published)

  return (
    <SiteShell>
      {/* Founders & Co-Founder — primary focus of About */}
      <section className="founders-section section-pad">
        <Reveal className="about-lead-strip">
          <div>
            <Eyebrow>About Rooted Spaces</Eyebrow>
            <h1>{content.aboutTitle}</h1>
            <p>{content.aboutLead}</p>
          </div>
          <div className="about-compact-stats">
            <div>
              <b>{content.completedProjects}</b>
              <span>Completed projects</span>
            </div>
            <div>
              <b>{content.established}</b>
              <span>Established</span>
            </div>
            <div>
              <b>{content.yearsExperience}</b>
              <span>Years combined</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="founders-heading-block">
          <SectionHead
            label="FOUNDERS & CO-FOUNDER"
            title="Meet the leadership team."
            text={content.combinedExperienceNote}
          />
        </Reveal>

        <div className="founder-grid">
          {visibleFounders.map((founder, i) => (
            <Reveal key={founder.id} delay={i * 90} as="article" className="founder-card">
              <div className={`team-portrait monogram-${i % 3}`}>
                {founder.portrait ? (
                  <img className={`portrait-${founder.id}`} src={founder.portrait} alt={founder.name} loading="lazy" />
                ) : (
                  <span>{founder.initials || founder.name.slice(0, 2).toUpperCase()}</span>
                )}
              </div>
              <div className="founder-info">
                <small className="team-role">{founder.role}</small>
                <h3>{founder.name}</h3>
                <p className="founder-qual">{founder.qualification}</p>
                <span className="founder-exp">{founder.experience}</span>
                {founder.specialization && (
                  <div className="founder-spec">
                    <small>SPECIALIZED IN</small>
                    <p>{founder.specialization}</p>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Concise Studio Specializations */}
      <section className="about-focus-section section-pad">
        <Reveal className="section-top">
          <SectionHead
            label="WHY ROOTED SPACES"
            title="What we specialize in."
          />
          <Link href="/projects" className="text-link desktop-only">
            See our work <ArrowRight size={15} />
          </Link>
        </Reveal>
        <div className="specializations">
          {differences.map(([num, title, desc]) => (
            <details key={num} name="studio-specialization">
              <summary><span>{title}</span><Plus size={18} aria-hidden="true" /></summary>
              <p>{desc}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteShell>
  )
}
