import type { Metadata } from 'next'
import { ContactPage } from '@/components/contact-page'

export const metadata: Metadata = {
  title: 'Contact | Rooted Spaces',
  description:
    'Get in touch with Rooted Spaces in Jakkur, Yelahanka, Bengaluru to start your interior design project.',
}

export default function Page() {
  return <ContactPage />
}
