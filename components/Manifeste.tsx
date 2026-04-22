'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

export default function Manifeste() {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('manifeste--visible')
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="manifeste" id="manifeste">
      <div className="container">
        <div className="manifeste-grid" ref={gridRef}>
          <div className="manifeste-img">
            <div className="manifeste-img-inner">
              <Image
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&q=80"
                alt="Cuisine de Tata PAO"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
          <div className="manifeste-text">
            <div className="eyebrow">Le manifeste</div>
            <h2>
              Recevoir,{' '}
              <span className="script">comme à la maison.</span>
            </h2>
            <p className="lede">
              « Chez Tata PAO, on ne sert pas un repas. On accueille, on rassemble, on partage. Chaque plat porte une histoire, celle de mes grand-mères, des fêtes de Yaoundé, des tablées qui n'en finissent pas. »
            </p>
            <p>
              Depuis dix ans, notre maison accompagne les plus beaux jours de nos clients avec une exigence : que la cuisine africaine y soit servie avec la même élégance que les plus grandes tables. Des saveurs d'ici et d'ailleurs, des produits sourcés avec soin, une équipe qui prend soin de vous comme de sa propre famille.
            </p>
            <p>
              Nous ne cuisinons pas pour impressionner. Nous cuisinons pour que, le soir venu, vos invités se souviennent d'avoir été aimés.
            </p>
            <div className="manifeste-signature">Tata PAO</div>
            <small>Fondatrice &amp; cheffe</small>
          </div>
        </div>
      </div>
    </section>
  )
}
