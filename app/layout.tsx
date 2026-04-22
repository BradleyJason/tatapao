import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Parisienne } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import LoadingScreen from '@/components/LoadingScreen'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const parisienne = Parisienne({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-parisienne',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tata PAO · Traiteur d\'exception · Cuisine africaine & événements',
  description: 'Traiteur camerounais d\'exception pour mariages, réceptions et grandes tablées. Service sur-mesure en Île-de-France depuis 2015.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${inter.variable} ${parisienne.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem('ls-done'))document.documentElement.classList.add('ls-done')}catch(e){}` }} />
        <LoadingScreen />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
