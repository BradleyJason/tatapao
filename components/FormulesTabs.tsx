'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface MenuSection {
  title: string
  items: string[]
  single?: boolean
}

interface Formule {
  id: number
  name: string
  price: string
  tagline: string
  img: string
  desc: string
  sections: MenuSection[]
  services: string
}

const FORMULES: Formule[] = [
  {
    id: 0,
    name: 'La Standard',
    price: '25',
    tagline: "l'essentiel, avec ame",
    img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80',
    desc: "Un buffet généreux et authentique, pour rassembler familles et amis autour des grands classiques de la maison. Service compris, mise en place élégante.",
    sections: [
      { title: 'Entrées', items: ['Salade de crudités', 'Macédoine', 'Pavés de pain'] },
      { title: 'Plats', items: ['Poisson braisé', 'Poulet braisé', 'Emincés de viande', 'Ndolè Royal'] },
      { title: 'Accompagnements', items: ['Riz blanc', 'Frites de plantain', 'Batons de manioc'] },
    ],
    services: "Marmites chauffantes, kits service, plateaux à salade, paniers à pain, nappage et décoration. Maître d'hôtel durant 4 heures.",
  },
  {
    id: 1,
    name: 'La Platine',
    price: '35',
    tagline: 'le raffinement quotidien',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
    desc: "Un cran au-dessus : avocats-crevettes à l'entrée, rôti de porc ou poulet DG en plat, et la douceur de verrines de fruits pour clôturer.",
    sections: [
      { title: 'Entrées', items: ['Avocats crevettes & mozzarella', 'Salade de crudités ou macédoine', 'Pavés de pain'] },
      { title: 'Plats', items: ['Poisson braisé', 'Poulet braisé', 'Porc braisé ou brochettes', 'Rôti de porc ou Poulet DG', 'Emincés ou tripes sautées', 'Ndolè Royal'] },
      { title: 'Accompagnements', items: ['Riz aux légumes', 'Frites de plantain', 'Batons de manioc', 'Plantains vapeur'] },
      { title: 'Desserts', items: ['Verrines de fruits · Crêpes'], single: true },
    ],
    services: "Marmites chauffantes, kits service, plateaux, présentoirs à sauces, paniers à pain, mise en place du buffet. Maître d'hôtel durant 4 heures.",
  },
  {
    id: 2,
    name: 'La Silver',
    price: '52',
    tagline: "avec cocktail d'accueil",
    img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80',
    desc: "Un cocktail d'accueil en guise d'ouverture, puis un buffet dînatoire complet. Pour les grandes occasions qui méritent un vin d'honneur à la hauteur.",
    sections: [
      { title: "Cocktail d'accueil", items: ['Samoussas poulet curry', 'Nems à la viande', 'Toasts au saumon', 'Minis burgers', 'Boulettes de viande', 'Roulés de wrap Saint-Moret', 'Navettes au thon', 'Jus de bissap', 'Jus ananas gingembre'] },
      { title: 'Entrées', items: ["Salade d'avocats crevettes", 'Crudités ou macédoine', 'Sauces César et cocktail', 'Pavés de pain'] },
      { title: 'Plats', items: ['Poisson braisé', 'Poulet braisé', 'Porc braisé ou brochettes', 'Emincés ou Poulet DG', 'Ndolè Royal', 'Légumes sautés'] },
      { title: 'Desserts', items: ['Farandoles de fruits', 'Pâtisseries diverses'] },
    ],
    services: "Marmites chauffantes or, kits service or, menu imprimé, plateaux, présentoirs apéro et à sauces, mise en place. Maître d'hôtel durant 8 heures.",
  },
  {
    id: 3,
    name: 'La Gold',
    price: '63',
    tagline: 'la signature Tata PAO',
    img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80',
    desc: "Notre formule la plus choisie. Mignardises salées et sucrées, quatre jus maison, buffet dînatoire complet et une fontaine de chocolat. Effet fumée blanche à l'apéro.",
    sections: [
      { title: 'Mignardises salées', items: ['Samoussas poulet curry', 'Nems à la viande', 'Toasts au saumon', 'Minis burgers', 'Boulettes de viande', 'Brochettes de viande', 'Crevettes tempura', 'Navettes de thon'] },
      { title: 'Mignardises sucrées & Boissons', items: ['Cake nature et citron', 'Minis donuts', 'Tartelettes au chocolat', 'Crêpes & toppings', 'Jus de bissap', 'Jus gingembre ananas', 'Jus de baobab', 'Virgin mojito'] },
      { title: 'Entrées & Plats', items: ['Salade avocats crevettes', 'Macédoine · Crudités', 'Sauces César, cocktail', 'Poisson braisé', 'Poulet braisé', 'Porc braisé ou brochettes', 'Emincés · Tripes sautées', 'Rôti de porc · Poulet DG', 'Ndolè Royal · Eru Royal', 'Légumes sautés'] },
      { title: 'Accompagnements & Desserts', items: ['Riz blanc ou aux légumes', 'Brochettes frites de plantain', 'Waterfufu · Batons de manioc', 'Plantains vapeur', 'Rissolés de pommes de terre', 'Farandole de fruits', 'Assortiments de pâtisseries', 'Fontaine de chocolat'] },
    ],
    services: "Marmites or, kits service or, menu imprimé, présentoirs apéro, mise en place avec effet de fumée blanche. Maître d'hôtel durant 8 heures.",
  },
  {
    id: 4,
    name: 'La Diamond',
    price: '75',
    tagline: "l'expérience d'exception",
    img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80',
    desc: "Le sommet de la maison. Gigot d'agneau, pavés de saumon crème fraîche, assortiments de macarons, mur à champagne, sortie de gâteau avec effet fumée blanche. Tout y est.",
    sections: [
      { title: 'Mignardises salées', items: ['Samoussas poulet curry', 'Nems à la viande', 'Toasts au saumon', 'Minis burgers · Minis hot-dogs', 'Boulettes de viande', 'Brochettes de gésier', 'Plateau de charcuterie', 'Navettes de thon', 'Crevettes tempura'] },
      { title: 'Mignardises sucrées & Boissons', items: ['Assortiments de macarons', 'Tartelette au chocolat', 'Minis moelleux au chocolat', 'Tarte au citron', 'Minis coupes pâtissières', 'Jus bissap · gingembre ananas', 'Jus de baobab', 'Virgin mojito · Mocktail ananas'] },
      { title: 'Entrées & Plats', items: ['Salade avocats crevettes', "Salade d'avocat saumon", 'Macédoine · Crudités', 'Sauces César, balsamique, cocktail', 'Poisson braisé · Poulet braisé', "Gigot d'agneau", 'Emincés de viande · Rôti de porc', 'Ndolè Royal · Eru Royal', 'Pavés de saumon crème fraîche'] },
      { title: 'Accompagnements & Desserts', items: ['Riz blanc ou aux légumes', 'Brochettes frites de plantain', 'Frites de patates douces', 'Waterfufu · Batons de manioc', 'Plantains vapeur', 'Rissolés de pommes de terre', 'Farandole de fruits', 'Pâtisseries · Fontaine de chocolat'] },
    ],
    services: "Mur à champagne & coupes, apéritif avec effet fumée blanche, sortie de gâteau avec fumée blanche. Maître d'hôtel 8h.",
  },
]

const TAB_LABELS = [
  { label: 'Standard', price: '25€', icon: '✦' },
  { label: 'Platine',  price: '35€', icon: '◇' },
  { label: 'Silver',   price: '52€', icon: '✧' },
  { label: 'Gold',     price: '63€', icon: '♛' },
  { label: 'Diamond',  price: '75€', icon: '◆' },
]

export default function FormulesTabs() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [transitionKey, setTransitionKey] = useState(0)
  const [animDir, setAnimDir] = useState<'right' | 'left' | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const f = FORMULES[activeIdx]

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('formules--visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  function switchTab(i: number) {
    setAnimDir(i > activeIdx ? 'right' : 'left')
    setActiveIdx(i)
    setTransitionKey(k => k + 1)
  }

  return (
    <section className="formules" id="formules" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Nos formules</div>
          <h2>
            Cinq tables, <span className="script">cinq histoires.</span>
          </h2>
          <p>
            De l'intime réception au mariage de trois cents convives, choisissez la formule qui vous ressemble. Chaque proposition inclut le service, la mise en place et une équipe à vos côtés.
          </p>
          <div className="divider-ornament"><span className="dot" /></div>
        </div>

        <div className="formules-tabs">
          {TAB_LABELS.map((t, i) => (
            <button
              key={t.label}
              className={`formule-tab${activeIdx === i ? ' active' : ''}`}
              onClick={() => switchTab(i)}
              suppressHydrationWarning
            >
              <span className="tab-icon">{t.icon}</span>
              {t.label}
              <span className="tab-price">{t.price}</span>
            </button>
          ))}
        </div>

        <div className="formule-panel" key={transitionKey} data-dir={animDir ?? undefined}>
          <div className="formule-visual">
            <Image
              src={f.img}
              alt={f.name}
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              style={{ objectFit: 'cover' }}
            />
            <div className="formule-badge">Formule {TAB_LABELS[activeIdx].label}</div>
            <div className="formule-price-tag">
              <span className="price">{f.price}€</span>
              <small>par convive</small>
            </div>
          </div>
          <div className="formule-content">
            <h3>{f.name}</h3>
            <div className="formule-tagline">{f.tagline}</div>
            <p className="formule-desc">{f.desc}</p>
            <div className="formule-sections">
              {f.sections.map((s) => (
                <div key={s.title} className={`formule-section${s.single ? ' single' : ''}`}>
                  <h5>{s.title}</h5>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="formule-services">
              <h6>Services compris</h6>
              <p>{f.services}</p>
            </div>
            <div className="formule-cta">
              <Link href="/#contact" className="btn btn-primary">
                Réserver cette formule <span className="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
