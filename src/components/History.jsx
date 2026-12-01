import { timeline } from '../data/content.js'
import RibbonMotif from './RibbonMotif.jsx'

export default function History() {
  return (
    <section id="historia" className="relative overflow-hidden bg-ink py-24 text-porcelain">
      <RibbonMotif
        className="pointer-events-none absolute -left-16 bottom-0 h-32 w-[380px] opacity-10"
        tone="#FCFBF9"
      />
      <div className="container-page">
        <p className="eyebrow text-skyline">Nossa história</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl sm:text-4xl">
          40 anos de ética e cuidado com quem confia em nós
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-porcelain/70">
          Em 1984, o cirurgião-dentista Pedro João Hauy fundou a clínica que leva seu
          nome, guiado pela ética e por um relacionamento próximo com cada paciente.
          Ao longo das décadas, novas especialidades passaram a compor a equipe —
          sempre preservando o mesmo espírito de cuidado que deu início a essa história.
        </p>

        <ol className="mt-14 grid gap-8 border-t border-porcelain/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((t) => (
            <li key={t.year} className="border-l-2 border-azure/60 pl-5">
              <p className="font-display text-xl text-skyline">{t.year}</p>
              <p className="mt-2 text-sm leading-relaxed text-porcelain/70">{t.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
