const photos = [
  { src: '/images/recepcao-espera.jpg', alt: 'Sala de espera confortável da Clínica Hauy' },
  { src: '/images/entrada.jpg', alt: 'Recepção e entrada da Clínica Hauy' },
  { src: '/images/missao-visao-valores.jpg', alt: 'Missão, visão e valores expostos na clínica' },
]

export default function Facility() {
  return (
    <section id="estrutura" className="bg-mist/60 py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow text-sand">Nossa estrutura</p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            Um ambiente pensado para o seu conforto
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {photos.map((p) => (
            <img
              key={p.src}
              src={p.src}
              alt={p.alt}
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-soft"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
