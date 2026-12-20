'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Maximize2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Lightbox, SiteShell } from '@/components/site-chrome'
import type { WorkItem } from '@/lib/site-data'
import { useSiteStore } from '@/lib/use-site-store'

export function OurWorkPage({ extraFolderImages = [] }: { extraFolderImages?: WorkItem[] }) {
  const { workItems } = useSiteStore()
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState<WorkItem | null>(null)

  const combinedItems = useMemo(() => {
    const stored = workItems.filter(w => w.published)
    const seen = new Set(stored.map(s => s.image))
    const extras = extraFolderImages.filter(x => !seen.has(x.image))
    return [...extras, ...stored]
  }, [workItems, extraFolderImages])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(combinedItems.map(item => item.category)))],
    [combinedItems]
  )

  const visible = useMemo(
    () =>
      filter === 'All' ? combinedItems : combinedItems.filter(item => item.category === filter),
    [combinedItems, filter]
  )

  return (
    <SiteShell>
      <section className="our-work-section section-pad">
        <header className="archive-header">
          <h1>Our work<span>.</span></h1>
          <p>Explore our completed spaces by room or finish.</p>
        </header>
        <div className="archive-toolbar">
          <div className="project-filters" aria-label="Filter our work gallery">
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
          <span className="archive-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'photo' : 'photos'}</span>
        </div>

        <div className="work-masonry-grid">
          {visible.map((item, i) => (
            <Reveal key={item.id} delay={Math.min((i % 6) * 55, 280)}>
              <button
                type="button"
                className="work-card"
                onClick={() => setLightbox(item)}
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
                  <p>{item.caption}</p>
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

      {lightbox && (
        <Lightbox
          image={lightbox.image}
          title={lightbox.title}
          caption={`${lightbox.category} · ${lightbox.caption}`}
          onClose={() => setLightbox(null)}
        />
      )}
    </SiteShell>
  )
}
