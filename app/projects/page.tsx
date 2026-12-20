import type { Metadata } from 'next'
import { ProjectsPage } from '@/components/projects-page'

export const metadata: Metadata = {
  title: 'Projects | Rooted Spaces',
  description:
    'Explore 1078 Interiors and selected residential projects, modular kitchens, wardrobes and living spaces by Rooted Spaces.',
}

export default function Page() {
  return <ProjectsPage />
}
