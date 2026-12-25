import type { Metadata } from 'next'
import { ProjectsPage } from '@/components/projects-page'

export const metadata: Metadata = {
  title: 'Our Projects | Rooted Spaces',
  description:
    'Browse the Rooted Spaces gallery of completed kitchens, wardrobes, living rooms, pooja mandirs, study units and factory work.',
}

export default function Page() {
  return <ProjectsPage />
}
