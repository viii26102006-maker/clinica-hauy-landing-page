import { differentiators } from '../data/content.js'
import { Clock, MapPin, ScanLine, Sparkles } from 'lucide-react'

const icons = [Sparkles, Clock, ScanLine, MapPin]

export default function Differentiators() {
  return (
    <section id="diferenciais" className="bg-porcelain py-24">
      <div className="container-page">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-sand">Por que escolher a Clínica Hauy</p>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              Tradição e tecnologia a serviço do seu sorriso
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/70">
              Quatro décadas dedicadas à excelência odontológica com estrutura completa,
              atendimento exclusivo e tecnologia de ponta para o seu bem-estar.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white p-2.5 shadow-soft border border-ink/5">
            <img
              src="/images/consultorio-1.jpg"
              alt="Consultório odontológico moderno na Clínica Hauy"
              className="h-56 sm:h-64 w-full rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item, i) => {
            const Icon = icons[i]
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-ink/8 bg-white p-7 transition-shadow hover:shadow-soft"
              >
                <Icon className="text-marine" size={28} strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
