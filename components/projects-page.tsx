'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Maximize2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Lightbox, SiteShell } from '@/components/site-chrome'
import type { WorkItem } from '@/lib/site-data'
import { useSiteStore } from '@/lib/use-site-store'

const portfolioCategories: Record<string, string> = {
  Kitchen: 'Kitchens',
  Wardrobe: 'Wardrobes',
  Bedroom: 'Bedrooms & Study',
  Living: 'Living & Pooja',
  Villa: 'Full-home interiors',
}

export function ProjectsPage({ extraFolderImages = [] }: { extraFolderImages?: WorkItem[] }) {
  const { workItems, projects } = useSiteStore()
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState<WorkItem | null>(null)

  const combinedItems = useMemo(() => {
    const gallery: WorkItem[] = []
    const seen = new Set<string>()
    function add(item: WorkItem) {
      if (!item.image || seen.has(item.image)) return
      seen.add(item.image)
      gallery.push({ ...item, category: portfolioCategories[item.category] ?? item.category })
    }
    const published = projects.filter(project => project.published)
    for (const project of published.sort((a, b) => Number(!!b.featured) - Number(!!a.featured))) {
      const caption = [project.location, project.area, project.designNote || project.scope].filter(Boolean).join(' · ')
      add({ ...project, id: `project-${project.id}`, caption })
      if (project.detailImage) {
        add({ ...project, id: `detail-${project.id}`, title: `${project.title} · Detail`, image: project.detailImage, caption })
      }
    }
    for (const item of workItems.filter(item => item.published)) add(item)
    for (const item of extraFolderImages) add(item)
    return gallery
  }, [workItems, projects, extraFolderImages])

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
          <h1>Project Work</h1>
          <label className="portfolio-select">
            <span>Category</span>
            <select value={filter} onChange={event => setFilter(event.target.value)}>
              {categories.map(category => (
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
          caption={lightbox.category}
          onClose={() => setLightbox(null)}
        />
      )}
    </SiteShell>
  )
}
