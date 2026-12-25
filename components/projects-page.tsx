'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Maximize2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Lightbox, SiteShell } from '@/components/site-chrome'
import { portfolio } from '@/lib/portfolio'

export function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const visible = portfolio
    .filter(group => filter === 'All' || group.category === filter)
    .flatMap(group => group.photos.map(photo => ({ ...photo, category: group.category })))
  const photo = photoIndex === null ? null : visible[photoIndex]

  function movePhoto(direction: number) {
    setPhotoIndex(index => index === null ? null : (index + direction + visible.length) % visible.length)
  }

  return (
    <SiteShell>
      <section className="our-work-section section-pad">
        <header className="archive-header">
          <h1>Our Projects</h1>
          <label className="portfolio-select">
            <span>Category</span>
            <select value={filter} onChange={event => setFilter(event.target.value)}>
              {['All', ...portfolio.map(group => group.category)].map(category => (
                <option key={category} value={category}>{category === 'All' ? 'All projects' : category}</option>
              ))}
            </select>
          </label>
        </header>
        <div className="portfolio-count">
          <span className="archive-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'photo' : 'photos'}</span>
        </div>

        <div className="work-masonry-grid">
          {visible.map((item, i) => (
            <Reveal key={item.image} delay={Math.min((i % 6) * 55, 280)}>
              <button
                type="button"
                className="work-card"
                onClick={() => setPhotoIndex(i)}
              >
                <div className="work-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="work-zoom" aria-hidden="true">
                    <Maximize2 size={15} />
                  </span>
                  <span className="work-cat-badge">{item.category}</span>
                </div>
                <div className="work-card-meta">
                  <h3>{item.title}</h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="work-cta-bar">
          <div>
            <b>Want to see more or start your own home?</b>
            <span>We design, manufacture and execute turnkey interiors across Bengaluru.</span>
          </div>
          <Link href="/contact" className="button button-green">
            Book a consultation <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>

      {photo && photoIndex !== null && (
        <Lightbox
          image={photo.image}
          title={photo.title}
          caption={`${photo.category} · ${photoIndex + 1} / ${visible.length}`}
          onMove={movePhoto}
          onClose={() => setPhotoIndex(null)}
        />
      )}
    </SiteShell>
  )
}
