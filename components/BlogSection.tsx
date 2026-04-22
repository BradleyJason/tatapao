import Image from 'next/image'
import Link from 'next/link'

const POSTS = [
  {
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80',
    cat: 'Recettes',
    date: '18 Avril 2026',
    duration: '6 min',
    title: 'Le Ndolè Royal : la recette qui nous a fait connaître',
    excerpt: "Feuilles de ndolè, crevettes, poisson fumé, pâte d'arachide. Tata nous livre les secrets de son plat signature, celui qu'on retrouve dans toutes nos formules.",
  },
  {
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80',
    cat: 'Mariages',
    date: '02 Avril 2026',
    duration: '8 min',
    title: 'Mariage franco-camerounais : réussir le mélange des deux familles',
    excerpt: 'Entre traditions, protocoles et timing du buffet, voici comment nous composons des menus qui parlent à toutes les tablées, des grands-parents aux cousins.',
  },
  {
    img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80',
    cat: 'Coulisses',
    date: '21 Mars 2026',
    duration: '4 min',
    title: 'Mur à champagne : la mise en place minute par minute',
    excerpt: "74 flûtes, un timing précis, une chorégraphie d'équipe. On vous raconte les coulisses de ce moment devenu signature de nos formules Diamond.",
  },
]

export default function BlogSection() {
  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Le journal</div>
          <h2>
            Dans la cuisine <span className="script">de Tata</span>
          </h2>
          <p>
            Recettes, coulisses de mariages, inspirations. Le quotidien de la maison, raconté à la première personne.
          </p>
        </div>

        <div className="blog-grid">
          {POSTS.map((post) => (
            <article key={post.title} className="blog-card">
              <div className="img">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes="(max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="meta">
                <span className="cat">{post.cat}</span> · {post.date} · {post.duration}
              </div>
              <h4>{post.title}</h4>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <Link href="#" className="btn btn-ghost">
            Lire toutes les publications <span className="arrow" />
          </Link>
        </div>
      </div>
    </section>
  )
}
