import { services } from '../data/content.js'

export default function Services() {
  return (
    <section id="servicos" className="bg-mist/60 py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-sand">Tratamentos</p>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              Serviços e especialidades
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink/65">
            Da odontologia estética à odontopediatria, cuidamos de cada fase do sorriso
            da sua família em um único endereço.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-ink/8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="bg-porcelain p-7 transition-colors hover:bg-white">
              <h3 className="font-display text-lg text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
