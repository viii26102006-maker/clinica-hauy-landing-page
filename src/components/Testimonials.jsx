import { testimonials } from '../data/content.js'
import { ExternalLink, Star } from 'lucide-react'

export const GOOGLE_BUSINESS_URL = 'https://share.google/qBIYPbnLKOvxvta5o'

export default function Testimonials() {
  return (
    <section id="depoimentos" className="bg-porcelain py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink shadow-sm border border-ink/8">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                Google Meu Negócio
              </span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
                <span className="ml-1 text-xs font-bold text-ink">5.0</span>
              </div>
            </div>

            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              Avaliações de quem confia no nosso cuidado
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">
              Confira a experiência de nossos pacientes e veja o perfil oficial da Clínica Hauy no Google.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GOOGLE_BUSINESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-xs font-semibold text-ink shadow-sm transition-all hover:bg-parchment hover:border-ink/30"
            >
              <span>Ver perfil no Google</span>
              <ExternalLink size={14} />
            </a>
            <a
              href={GOOGLE_BUSINESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-marine px-5 py-2.5 text-xs font-semibold text-porcelain shadow-sm transition-transform hover:scale-105"
            >
              <span>Deixar uma avaliação</span>
              <Star size={13} className="fill-porcelain text-porcelain" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => {
            const initials = t.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)

            return (
              <figure
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-ink/8 bg-white p-7 shadow-sm transition-all hover:shadow-soft"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(t.rating || 5)].map((_, i) => (
                        <Star key={i} size={16} className="fill-[#F59E0B] text-[#F59E0B]" />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-ink/50">{t.date}</span>
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-ink/80 italic">
                    “{t.text}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/5 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sand/20 font-display text-xs font-bold text-marine">
                    {initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-ink/50">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
