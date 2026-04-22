import type { Metadata } from 'next'
import FormulesTabs from '@/components/FormulesTabs'
import CompareTable from '@/components/CompareTable'
import DevisConfigurator from '@/components/DevisConfigurator'
import LocationSection from '@/components/LocationSection'

export const metadata: Metadata = {
  title: 'Formules & Tarifs · Tata PAO Traiteur',
  description: 'Découvrez nos cinq formules traiteur : Standard, Platine, Silver, Gold, Diamond. Location vaisselle et couverts. Devis en ligne.',
}

export default function FormulesPage() {
  return (
    <main style={{ paddingTop: '5rem' }}>
      <FormulesTabs />
      <CompareTable />
      <DevisConfigurator />
      <LocationSection />
    </main>
  )
}
