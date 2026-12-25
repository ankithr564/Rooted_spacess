'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight, MoveUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Eyebrow, SiteShell } from '@/components/site-chrome'
import { initialSiteContent as content } from '@/lib/site-data'

const heroImages = [
  { src: '/hero/courtyard-living.webp', focalPoint: '78%' },
  { src: '/hero/olive-kitchen.webp', focalPoint: '66%' },
  { src: '/hero/balcony-bedroom.webp', focalPoint: '77%' },
  { src: '/hero/verandah-dining.webp', focalPoint: '69%' },
  { src: '/hero/window-library.webp', focalPoint: '72%' },
]

const studioBenefits = [
  ['🛡️', '10-year warranty'],
  ['🧾', 'No hidden costs'],
  ['📐', 'Tailored design solutions'],
  ['💎', 'Premium quality materials'],
  ['🛋️', 'Functional and elegant spaces'],
  ['🗓️', 'On-time project delivery'],
]

function useAutoAdvance(element: React.RefObject<HTMLElement | null>, paused: boolean, ms: number, advance: () => void) {
  const advanceRef = useRef(advance)
  useEffect(() => { advanceRef.current = advance }, [advance])
  useEffect(() => {
    if (paused || !element.current) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let timer: number | undefined
    function sync() {
      window.clearInterval(timer)
      if (visible && !document.hidden && !motion.matches) {
        timer = window.setInterval(() => advanceRef.current(), ms)
      }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(element.current)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearInterval(timer)
      observer.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [element, paused, ms])
}

export function HomePage() {
  const [openStep, setOpenStep] = useState<string | null>(content.processSteps[0]?.id ?? null)
  const hero = useRef<HTMLElement>(null)
  const process = useRef<HTMLElement>(null)
  const [slide, setSlide] = useState(0)
  useAutoAdvance(hero, false, 5000, () => setSlide(i => (i + 1) % heroImages.length))
  useAutoAdvance(process, !content.processSteps.length, 1200, () => {
    setOpenStep(id => {
      const index = content.processSteps.findIndex(step => step.id === id)
      return content.processSteps[(index + 1) % content.processSteps.length].id
    })
  })
  const roadmapRows = Array.from({ length: Math.ceil(content.processSteps.length / 5) }, (_, row) =>
    content.processSteps.slice(row * 5, row * 5 + 5)
  )
  const stats = content.stats?.length
    ? content.stats
    : [
        { id: 'completed', value: content.completedProjects, label: 'Completed projects' },
        { id: 'established', value: content.established, label: 'Studio established' },
        { id: 'experience', value: content.yearsExperience, label: 'Years combined experience' },
        { id: 'factory', value: content.factoryLabel, label: 'Factory manufacturing' },
      ]

  return (
    <SiteShell>
      {/* Hero */}
      <section id="top" className="hero" ref={hero}>
        <div className="hero-slides" aria-hidden="true">
          {heroImages.map(({ src, focalPoint }, i) => (
            <div key={src} className={`hero-slide ${i === slide ? 'current' : ''}`}
              style={{ backgroundImage: `url("${src}")`, '--mobile-focus': focalPoint } as CSSProperties} />
          ))}
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <Eyebrow light>BENGALURU · EST. {content.established}</Eyebrow>
          <h1>
            {content.headline}
            <br />
            <em>{content.headlineEmphasis}</em>
          </h1>
          <p>{content.description}</p>
          <div className="hero-actions">
            <Link className="button button-ivory" href="/projects">
              Explore our work <ArrowRight size={16} />
            </Link>
            <Link className="text-link light-link" href="/contact">
              Book a consultation <MoveUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="hero-caption">
          <span>DESIGN CATALOGUE · 2026–27</span>
          <span>Homes with roots, designed to breathe</span>
        </div>
        <a className="scroll-cue" href="#highlights" aria-label="Scroll to explore">
          <ArrowDown size={16} />
        </a>
        <div className="hero-side-note">THOUGHTFUL BY NATURE</div>
      </section>

      {/* Studio Highlights / Stats Strip */}
      <section className="home-stats-section" id="highlights">
        <div className="home-stats-grid">
          {stats.map((stat, i) => (
            <Reveal key={stat.id} delay={i * 80} className="home-stat-card">
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="why-studio section-pad">
        <Reveal className="why-intro">
          <h2>Why choose<br /><em>Rooted Spaces?</em></h2>
          <p>We bring architectural design, engineering and practical planning together. One team takes your home from the first concept through to the final installation.</p>
        </Reveal>
        <ul>
          {studioBenefits.map(([emoji, reason]) => (
            <li key={reason}><span className="benefit-emoji" aria-hidden="true">{emoji}</span>{reason}</li>
          ))}
        </ul>
      </section>

      {/* Our Process — kept on Home Page as requested */}
      <section className="process-section section-pad" id="process" ref={process}>
        <Reveal className="process-heading">
          <Eyebrow>OUR PROCESS · HOW WE WORK</Eyebrow>
          <h2>
            From the first call{' '}
            <br />
            to the <em>final key.</em>
          </h2>
          <p>
            Follow your home from the first measurements to handover. Select a step to see what happens.
          </p>
          <Link className="text-link" href="/contact">
            Start a conversation <ArrowRight size={15} />
          </Link>
        </Reveal>
        <Reveal className="roadmap" threshold={0.02}>
          {roadmapRows.map((row, rowIndex) => (
            <ol className="roadmap-row" key={row[0].id}>
              {row.map((step, i) => {
                const active = openStep === step.id
                return (
                  <li key={step.id} style={{ '--step-index': rowIndex * 5 + i } as CSSProperties} className={active ? 'milestone is-open' : 'milestone'}>
                    <h3>
                      <button type="button" aria-expanded={active} aria-controls={`detail-${step.id}`}
                        onClick={() => setOpenStep(active ? null : step.id)}>
                        <span className="milestone-pin">{String(rowIndex * 5 + i + 1).padStart(2, '0')}</span>
                        <span>{step.title}</span>
                      </button>
                    </h3>
                    <div id={`detail-${step.id}`} className="milestone-detail" aria-hidden={!active}>
                      <div><p>{step.description}</p></div>
                    </div>
                  </li>
                )
              })}
            </ol>
          ))}
        </Reveal>
      </section>

      {/* Closing Quote Band */}
      <section className="quote-section">
        <Reveal>
          <Eyebrow light>A NOTE FROM THE STUDIO</Eyebrow>
          <blockquote>
            &ldquo;A home should hold the shape of your life — and still leave room for it to
            grow.&rdquo;
          </blockquote>
          <span>ROOTED SPACES · BENGALURU</span>
        </Reveal>
      </section>
    </SiteShell>
  )
}
