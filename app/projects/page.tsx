import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import { ProjectsPage } from '@/components/projects-page'
import type { WorkItem } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Project Work | Rooted Spaces',
  description:
    'Browse the Rooted Spaces gallery of completed kitchens, wardrobes, living rooms, pooja mandirs, study units and factory work.',
}

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])

function loadPublicImages(): WorkItem[] {
  const dir = path.join(process.cwd(), 'images')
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
        caption: '',
        category: inferCategory(cleanName),
        image: `/project-images/${encodeURIComponent(file)}`,
        published: true,
      }
    })
}

function inferCategory(name: string) {
  const text = name.toLowerCase()
  if (/wardrobe|closet|dressing/.test(text)) return 'Wardrobes'
  if (/kitchen|cook/.test(text)) return 'Kitchens'
  if (/pooja|mandir|temple/.test(text)) return 'Living & Pooja'
  if (/bed|bedroom/.test(text)) return 'Bedrooms & Study'
  if (/study|desk|office/.test(text)) return 'Bedrooms & Study'
  return 'Living & Pooja'
}

export default function Page() {
  const extraFolderImages = loadPublicImages()
  return <ProjectsPage extraFolderImages={extraFolderImages} />
}
