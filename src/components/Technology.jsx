const items = [
  {
    title: 'Radiografia digital',
    desc: 'Imagens de alta definição com menor exposição à radiação, reveladas na hora.',
  },
  {
    title: 'Scanner intraoral',
    desc: 'Moldagem digital sem massa de moldagem, mais rápida e confortável.',
  },
  {
    title: 'Planejamento 3D do sorriso',
    desc: 'Simulação do resultado final antes de iniciar tratamentos estéticos.',
  },
  {
    title: 'Consultórios climatizados',
    desc: 'Ambientes equipados e organizados para cada especialidade da clínica.',
  },
]

export default function Technology() {
  return (
    <section id="tecnologia" className="bg-ink py-24 text-porcelain">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow text-skyline">Estrutura e tecnologia</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Equipamentos modernos, decisões mais seguras
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-porcelain/70">
            Investimos continuamente em tecnologia para que cada diagnóstico seja preciso
            e cada tratamento, previsível — sem abrir mão do cuidado pessoal que nos
            acompanha desde 1984.
          </p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.title} className="border-l-2 border-azure/50 pl-4">
                <dt className="font-display text-base">{item.title}</dt>
                <dd className="mt-1 text-sm text-porcelain/65">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src="/images/consultorio-1.jpg"
            alt="Consultório odontológico equipado da Clínica Hauy"
            className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <img
            src="/images/atendimento.jpg"
            alt="Dr. Hauy realizando atendimento com apoio de imagem digital"
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <img
            src="/images/consultorio-infantil.jpg"
            alt="Consultório dedicado à odontopediatria"
            className="aspect-square w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  )
}
