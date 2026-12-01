import { blogPosts } from '../data/content.js'
import { ArrowRight } from 'lucide-react'

export default function Blog() {
  return (
    <section id="blog" className="bg-porcelain py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-sand">Blog educativo</p>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              Conteúdo para cuidar melhor do seu sorriso
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p) => (
            <a
              key={p.title}
              href="#"
              className="group rounded-2xl border border-ink/8 bg-white p-7 transition-shadow hover:shadow-soft"
            >
              <h3 className="font-display text-lg text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-marine">
                Ler artigo
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
