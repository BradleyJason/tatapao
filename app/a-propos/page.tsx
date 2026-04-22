import type { Metadata } from 'next'
import AboutSection from '@/components/AboutSection'

export const metadata: Metadata = {
  title: 'A propos · Tata PAO Traiteur',
  description: "L'histoire de Tata PAO : depuis Yaoundé jusqu'à Breuillet, dix ans de cuisine camerounaise d'exception au service de vos événements.",
}

export default function AProposPage() {
  return (
    <main style={{ paddingTop: '5rem' }}>
      <AboutSection />
    </main>
  )
}
