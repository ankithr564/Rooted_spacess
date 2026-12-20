'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Lightbox, SectionHead, SiteShell } from '@/components/site-chrome'
import type { Project } from '@/lib/site-data'
import { useSiteStore } from '@/lib/use-site-store'

export function ProjectsPage() {
  const { projects } = useSiteStore()
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState<Project | null>(null)

  const published = useMemo(() => projects.filter(p => p.published), [projects])
  const featured = useMemo(() => published.find(p => p.featured) || published[0], [published])
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(published.map(p => p.category)))],
    [published]
  )
  const gridProjects = useMemo(
    () => published.filter(p => (filter === 'All' ? true : p.category === filter)),
    [published, filter]
  )

  return (
    <SiteShell>
      <header className="portfolio-title">
        <h1>Inside our homes</h1>
        <a className="text-link" href="#portfolio">Explore by room <ArrowRight size={15} /></a>
      </header>
      {featured && (
        <section className="signature-section section-pad">
          <Reveal className="signature-grid">
            <div className="signature-visual">
              <button
                type="button"
                className="signature-photo-btn"
                onClick={() => setLightbox(featured)}
                aria-label={`View ${featured.title} full size`}
              >
                <img src={featured.image} alt={`${featured.title} — ${featured.scope}`} />
              </button>
              {featured.detailImage && (
                <img
                  src={featured.detailImage}
                  alt={`${featured.title} detail`}
                  className="signature-detail-img"
                />
              )}
            </div>
            <div className="signature-copy">
              <div className="eyebrow">
                <span />
                {featured.title}
              </div>
              <h2>{featured.category} in {featured.location.split(',')[0]}</h2>
              <p className="project-byline">{featured.area} <span aria-hidden="true">/</span> {featured.scope}</p>
              {featured.designNote ? (
                <p className="project-narrative">{featured.designNote}</p>
              ) : featured.quote && <blockquote>&ldquo;{featured.quote}&rdquo;</blockquote>}
              <Link href="/contact" className="text-link">
                Plan your interiors <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </section>
      )}

      <section className="projects-section section-pad" id="portfolio">
        <Reveal className="section-top">
          <SectionHead
            label="PROJECT PORTFOLIO"
            title="Homes & spaces crafted by us."
            text="Filter by space type to explore kitchens, living rooms, wardrobes, pooja mandirs and bedrooms."
          />
          <div className="project-filters" aria-label="Filter projects">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                className={filter === cat ? 'filter-active' : ''}
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="project-grid">
          {gridProjects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={Math.min(i * 50, 300)}
              className={`project-card-wrap project-card-${i % 3}`}
            >
              <button
                type="button"
                className="project-card"
                onClick={() => setLightbox(project)}
              >
                <img src={project.image} alt={`${project.title} — ${project.scope}`} loading="lazy" />
                <span className="project-overlay">
                  <span className="project-category">
                    {project.category} · {project.area}
                  </span>
                  <b>{project.title}</b>
                  <span className="project-location">
                    {project.location} <ArrowUpRight size={15} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="project-footnote">
          <span>Every image is sourced directly from the Rooted Spaces 2026–27 catalogue.</span>
          <Link href="/our-work" className="text-link">
            View complete Our Work gallery <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {lightbox && (
        <Lightbox
          image={lightbox.image}
          title={lightbox.title}
          caption={`${lightbox.location} · ${lightbox.area} · ${lightbox.scope}`}
          onClose={() => setLightbox(null)}
        />
      )}
    </SiteShell>
  )
}
