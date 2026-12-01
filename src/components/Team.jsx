export default function Team() {
  return (
    <section id="equipe" className="bg-porcelain py-24">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <img
            src="/images/equipe-completa.jpg"
            alt="Equipe da Clínica Hauy Odontologia"
            className="w-full rounded-[1.75rem] object-cover shadow-soft"
          />
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-sand">Nossa equipe</p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            Pessoas dedicadas ao seu cuidado
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink/70">
            Fundada pelo cirurgião-dentista Pedro João Hauy, a clínica reúne hoje uma
            equipe multidisciplinar que compartilha o mesmo compromisso com ética,
            atenção e resultados duradouros. Cada especialista trabalha em conjunto
            para que o seu tratamento seja acompanhado do início ao fim.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/70">
            Da recepção à cadeira odontológica, o objetivo é sempre o mesmo: fazer você
            se sentir bem cuidado.
          </p>
        </div>
      </div>
    </section>
  )
}
