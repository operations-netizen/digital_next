import { pageMetadata } from '@/lib/seo'
import GalleryView from '@/components/gallery/GalleryView'

export const metadata = pageMetadata({
  title: 'Gallery',
  description:
    'Life at Digital Next - the events where our brands meet the industry, the floor we work from, and the things we launch.',
  path: '/gallery',
})

export default function GalleryPage() {
  return <GalleryView />
}
