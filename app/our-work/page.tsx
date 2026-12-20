import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import { OurWorkPage } from '@/components/our-work-page'
import type { WorkItem } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Our Work | Rooted Spaces',
  description:
    'Browse the Rooted Spaces gallery of completed kitchens, wardrobes, living rooms, pooja mandirs, study units and factory work.',
}

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])

function loadPublicImages(): WorkItem[] {
  const dir = path.join(process.cwd(), 'public', 'images')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter(file => IMAGE_EXTS.has(path.extname(file).toLowerCase()))
    .sort()
    .map(file => {
      const cleanName = path
        .basename(file, path.extname(file))
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())
      return {
        id: `folder-${file}`,
        title: cleanName,
        caption: 'Added from project images folder',
        category: 'Studio Gallery',
        image: `/images/${encodeURIComponent(file)}`,
        published: true,
      }
    })
}

export default function Page() {
  const extraFolderImages = loadPublicImages()
  return <OurWorkPage extraFolderImages={extraFolderImages} />
}
