'use client'

import { useEffect, useState } from 'react'
import {
  STORAGE_KEYS,
  initialFounders,
  initialProjects,
  initialServices,
  initialSiteContent,
  initialWorkItems,
  type Enquiry,
  type Founder,
  type Project,
  type Service,
  type SiteContent,
  type WorkItem,
} from '@/lib/site-data'

export function readStored<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    if (Array.isArray(fallback)) {
      return (Array.isArray(parsed) ? parsed : fallback) as T
    }
    if (typeof fallback === 'object' && fallback !== null) {
      return { ...fallback, ...parsed } as T
    }
    return parsed as T
  } catch {
    return fallback
  }
}

export function writeStored(key: string, value: unknown) {
  if (typeof window === 'undefined') return
  try {
    const serialized = JSON.stringify(value)
    window.localStorage.setItem(key, serialized)
    window.dispatchEvent(new Event('rooted-storage-update'))
  } catch {
    // Storage may be unavailable or full.
  }
}

export function useSiteStore() {
  const [content, setContent] = useState<SiteContent>(initialSiteContent)
  const [services, setServices] = useState<Service[]>(initialServices)
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [workItems, setWorkItems] = useState<WorkItem[]>(initialWorkItems)
  const [founders, setFounders] = useState<Founder[]>(initialFounders)
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const sync = () => {
      setContent(readStored(STORAGE_KEYS.content, initialSiteContent))
      setServices(readStored(STORAGE_KEYS.services, initialServices))
      setProjects(readStored(STORAGE_KEYS.projects, initialProjects).map(project => ({
        ...project,
        designNote: project.designNote ?? initialProjects.find(seed => seed.id === project.id)?.designNote,
      })))
      setWorkItems(readStored(STORAGE_KEYS.work, initialWorkItems))
      setFounders(
        readStored(STORAGE_KEYS.founders, initialFounders).map(f => {
          const seed = initialFounders.find(s => s.id === f.id)
          return { ...f, portrait: f.portrait ?? seed?.portrait, specialization: f.specialization ?? seed?.specialization ?? '' }
        })
      )
      setEnquiries(readStored(STORAGE_KEYS.enquiries, [] as Enquiry[]))
      setHydrated(true)
    }
    sync()
    window.addEventListener('storage', sync)
    window.addEventListener('rooted-storage-update', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('rooted-storage-update', sync)
    }
  }, [])

  return { content, services, projects, workItems, founders, enquiries, hydrated }
}
