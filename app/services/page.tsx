import type { Metadata } from 'next'
import { ServicesPage } from '@/components/services-page'

export const metadata: Metadata = {
  title: 'Services | Rooted Spaces',
  description:
    'Full-home interiors, modular kitchens, wardrobes, living & dining, bedrooms, pooja rooms and civil renovations crafted in our Bengaluru factory.',
}

export default function Page() {
  return <ServicesPage />
}
