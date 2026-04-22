import type { Metadata } from 'next'
import GallerySection from '@/components/GallerySection'

export const metadata: Metadata = {
  title: 'Galerie — Tata PAO Traiteur',
  description: 'Découvrez nos plus belles réalisations : mariages, cocktails, buffets et plats. Toutes les images viennent de vraies réceptions Tata PAO.',
}

export default function GaleriePage() {
  return (
    <main style={{ paddingTop: '5rem' }}>
      <GallerySection />
    </main>
  )
}
