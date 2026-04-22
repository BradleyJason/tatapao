'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type Step = 1 | 2 | 3 | 4 | 'success'

interface FormData {
  type: string
  date: string
  guests: string
  city: string
  formule: string
  first: string
  last: string
  email: string
  phone: string
  msg: string
}

const INITIAL: FormData = {
  type: '', date: '', guests: '', city: '', formule: '',
  first: '', last: '', email: '', phone: '', msg: '',
}

const EVENT_TYPES = [
  { val: 'Mariage', desc: "Cérémonie, vin d'honneur, dîner" },
  { val: 'Baptême', desc: 'Cérémonie familiale' },
  { val: 'Anniversaire', desc: 'Intime ou en grande tablée' },
  { val: 'Événement privé', desc: 'Soirée, réunion, autres' },
]

export default function ContactSection() {
  const [step, setStep] = useState<Step>(1)
  const [dir, setDir] = useState<'next' | 'prev' | null>(null)
  const [data, setData] = useState<FormData>(INITIAL)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('contact--visible'); obs.disconnect() } },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  function goStep(n: Step, d: 'next' | 'prev') {
    setDir(d)
    setStep(n)
  }

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Parlons de votre événement</div>
          <h2>
            Une table <span className="script">vous attend.</span>
          </h2>
          <p>
            Racontez-nous votre projet. Nous revenons vers vous sous 24 à 48h avec un premier retour et une proposition de rendez-vous.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Tata PAO Traiteur</h3>

            <div className="contact-info-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <div>
                <div className="lbl">Téléphone</div>
                <div className="val"><a href="tel:0764838291">07 64 83 82 91</a></div>
              </div>
            </div>

            <div className="contact-info-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <div>
                <div className="lbl">E-mail</div>
                <div className="val"><a href="mailto:tatapaofood@gmail.com">tatapaofood@gmail.com</a></div>
              </div>
            </div>

            <div className="contact-info-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <div>
                <div className="lbl">Adresse</div>
                <div className="val">Breuillet, 91650<br />Essonne · Île-de-France</div>
              </div>
            </div>

            <div className="contact-info-item">
              <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <div>
                <div className="lbl">Horaires</div>
                <div className="val">Lundi au Samedi<br />9h à 19h</div>
              </div>
            </div>
          </div>

          <div className="contact-form" data-dir={dir ?? undefined}>
            <div className="step-indicator">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className={`step-dot${step === n ? ' active' : ''}${typeof step === 'number' && n < step ? ' done' : ''}`}
                />
              ))}
            </div>

            {step === 1 && (
              <div className="contact-step active">
                <div className="step-label">Etape 01 · 04</div>
                <h4>Quel type d'événement organisez-vous ?</h4>
                <div className="tiles">
                  {EVENT_TYPES.map((t) => (
                    <button
                      key={t.val}
                      className={`contact-tile${data.type === t.val ? ' selected' : ''}`}
                      onClick={() => setData({ ...data, type: t.val })}
                      suppressHydrationWarning
                    >
                      <div className="ti-title">{t.val}</div>
                      <div className="ti-desc">{t.desc}</div>
                    </button>
                  ))}
                </div>
                <div className="contact-actions">
                  <button className="btn" onClick={() => goStep(2, 'next')} suppressHydrationWarning>
                    Suivant <span className="arrow" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="contact-step active">
                <div className="step-label">Etape 02 · 04</div>
                <h4>Quelques détails sur votre réception</h4>
                <div className="field">
                  <label>Date approximative</label>
                  <input
                    type="text"
                    placeholder="JJ / MM / AAAA"
                    value={data.date}
                    onChange={(e) => setData({ ...data, date: e.target.value })}
                    suppressHydrationWarning
                  />
                </div>
                <div className="field">
                  <div className="row">
                    <div>
                      <label>Nombre de convives</label>
                      <input
                        type="number"
                        placeholder="80"
                        value={data.guests}
                        onChange={(e) => setData({ ...data, guests: e.target.value })}
                        suppressHydrationWarning
                      />
                    </div>
                    <div>
                      <label>Lieu</label>
                      <input
                        type="text"
                        placeholder="Ville"
                        value={data.city}
                        onChange={(e) => setData({ ...data, city: e.target.value })}
                        suppressHydrationWarning
                      />
                    </div>
                  </div>
                </div>
                <div className="field">
                  <label>Formule envisagée</label>
                  <select
                    value={data.formule}
                    onChange={(e) => setData({ ...data, formule: e.target.value })}
                    suppressHydrationWarning
                  >
                    <option style={{ background: 'var(--color-bg-contrast)' }}>Je ne sais pas encore</option>
                    <option style={{ background: 'var(--color-bg-contrast)' }}>Standard · 25€</option>
                    <option style={{ background: 'var(--color-bg-contrast)' }}>Platine · 35€</option>
                    <option style={{ background: 'var(--color-bg-contrast)' }}>Silver · 52€</option>
                    <option style={{ background: 'var(--color-bg-contrast)' }}>Gold · 63€</option>
                    <option style={{ background: 'var(--color-bg-contrast)' }}>Diamond · 75€</option>
                  </select>
                </div>
                <div className="contact-actions">
                  <button className="back" onClick={() => goStep(1, 'prev')} suppressHydrationWarning>← Retour</button>
                  <button className="btn" onClick={() => goStep(3, 'next')} suppressHydrationWarning>
                    Suivant <span className="arrow" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="contact-step active">
                <div className="step-label">Etape 03 · 04</div>
                <h4>Comment vous joindre ?</h4>
                <div className="field">
                  <div className="row">
                    <div>
                      <label>Prénom</label>
                      <input
                        type="text"
                        placeholder="Aïcha"
                        value={data.first}
                        onChange={(e) => setData({ ...data, first: e.target.value })}
                        suppressHydrationWarning
                      />
                    </div>
                    <div>
                      <label>Nom</label>
                      <input
                        type="text"
                        placeholder="Dupont"
                        value={data.last}
                        onChange={(e) => setData({ ...data, last: e.target.value })}
                        suppressHydrationWarning
                      />
                    </div>
                  </div>
                </div>
                <div className="field">
                  <div className="row">
                    <div>
                      <label>E-mail</label>
                      <input
                        type="email"
                        placeholder="vous@exemple.com"
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                        suppressHydrationWarning
                      />
                    </div>
                    <div>
                      <label>Téléphone</label>
                      <input
                        type="tel"
                        placeholder="06 00 00 00 00"
                        value={data.phone}
                        onChange={(e) => setData({ ...data, phone: e.target.value })}
                        suppressHydrationWarning
                      />
                    </div>
                  </div>
                </div>
                <div className="contact-actions">
                  <button className="back" onClick={() => goStep(2, 'prev')} suppressHydrationWarning>← Retour</button>
                  <button className="btn" onClick={() => goStep(4, 'next')} suppressHydrationWarning>
                    Suivant <span className="arrow" />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="contact-step active">
                <div className="step-label">Etape 04 · 04</div>
                <h4>Un mot sur votre événement ?</h4>
                <div className="field">
                  <label>Votre message</label>
                  <textarea
                    rows={5}
                    placeholder="Racontez-nous votre projet, vos envies, vos questions..."
                    value={data.msg}
                    onChange={(e) => setData({ ...data, msg: e.target.value })}
                    suppressHydrationWarning
                  />
                </div>
                <div className="contact-actions">
                  <button className="back" onClick={() => goStep(3, 'prev')} suppressHydrationWarning>← Retour</button>
                  <button className="btn" onClick={() => goStep('success', 'next')} suppressHydrationWarning>
                    Envoyer ma demande <span className="arrow" />
                  </button>
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="contact-step active">
                <div className="contact-success">
                  <div className="check-circle">
                    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle
                        className="check-ring"
                        cx="40" cy="40" r="36"
                        stroke="var(--color-gold)"
                        strokeWidth="1"
                      />
                      <path
                        className="check-mark"
                        d="M24 40l12 12 20-20"
                        stroke="var(--color-gold)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h4>Votre demande est partie</h4>
                  <p>
                    Merci {data.first || 'à vous'}. Tata PAO ou un membre de l'équipe vous recontactera sous 24 à 48h.
                    En attendant, pourquoi ne pas parcourir nos{' '}
                    <Link href="/formules" style={{ color: 'var(--color-gold)' }}>formules</Link> ?
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
