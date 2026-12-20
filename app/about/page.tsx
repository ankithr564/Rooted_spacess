import type { Metadata } from 'next'
import { AboutPage } from '@/components/about-page'

export const metadata: Metadata = {
  title: 'About | Rooted Spaces',
  description:
    'Meet the founders and co-founder of Rooted Spaces, our engineering-led philosophy, green material approach and in-house factory in Bengaluru.',
}

export default function Page() {
  return <AboutPage />
}
