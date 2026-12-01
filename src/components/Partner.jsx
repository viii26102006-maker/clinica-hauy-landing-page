export default function Partner() {
  return (
    <section id="parceiros" className="bg-white py-24">
      
      {/* Dra. Mariana Mazza */}
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div className="order-1 lg:order-1">
          <p className="eyebrow text-sand">Parceria Clínica</p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            Dra. Mariana Mazza
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/70">
            <p>
              Cirurgiã-dentista formada pela UNESP – Faculdade de Odontologia de Araraquara (2004) e especialista em Ortodontia e Ortopedia Facial (2013).
            </p>
            <p>
              Ao longo desses 22 anos de trajetória profissional, adquiri ampla experiência no atendimento de pacientes de diferentes faixas etárias mantendo meu foco em um atendimento individualizado, humanizado e responsável. Atuo com tratamentos ortodônticos convencionais preventivos, interceptativos e corretivos.
            </p>
            <p>
              Tenho ampla experiência com os alinhadores Invisalign, altamente requisitados em minhas consultas quando realizo o planejamento e acompanhamento dos casos.
            </p>
            <p>
              Busco aliar conhecimento técnico, atualização profissional e atenção às necessidades individuais de cada paciente, proporcionando assim tratamentos seguros, personalizados e focados na saúde, função e estética do sorriso.
            </p>
          </div>
        </div>

        <div className="order-2 lg:order-2">
          <img
            src="/images/mariana-mazza.jpg"
            alt="Dra. Mariana Mazza"
            className="w-full rounded-[1.75rem] object-cover shadow-soft"
          />
        </div>
      </div>

      {/* Dra. Maria Fernanda Albaricci */}
      <div className="container-page mt-24 grid items-center gap-14 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <img
            src="/images/maria-fernanda.jpg"
            alt="Dra. Maria Fernanda Albaricci"
            className="w-full rounded-[1.75rem] object-cover shadow-soft"
          />
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-sand">Parceria Clínica</p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            Dra. Maria Fernanda Albaricci
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/70">
            <p>
              Graduada em 2005 pela UNIFEB, especialista desde 2007 em Periodontia, com mais de 20 anos de experiência, em constante atualização.
            </p>
            <p>
              Tratamento humanizado focado no diagnóstico, prevenção e tratamento das doenças periodontais, além de procedimentos estéticos e cirúrgicos da gengiva.
            </p>
            <p>
              Aliando o tratamento com vasta experiência clínica a técnicas modernas, oferecendo um tratamento personalizado, ético e seguro para restabelecer a saúde e a autoestima de meus pacientes.
            </p>
            <p className="font-medium text-ink">
              "Sorrisos transformam vidas, e essa é a minha missão."
            </p>
          </div>
        </div>
      </div>

      {/* Dra. Ana Clara Mariani */}
      <div className="container-page mt-24 grid items-center gap-14 lg:grid-cols-2">
        <div className="order-1 lg:order-1">
          <p className="eyebrow text-sand">Parceria Clínica</p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
            Dra. Ana Clara Mariani
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/70">
            <p>
              Cirurgiã-dentista, formada em Odontologia pela Uniara, em Araraquara, há 12 anos. Ao longo da minha trajetória, dediquei-me especialmente à área de Endodontia, na qual sou especialista há 10 anos, com formação pela APCD — Associação Paulista dos Cirurgiões-Dentistas.
            </p>
            <p>
              Minha trajetória profissional é marcada pela busca constante por excelência, precisão e atualização na área de tratamentos de canal, unindo conhecimento técnico e experiência clínica.
            </p>
          </div>
        </div>

        <div className="order-2 lg:order-2">
          <img
            src="/images/ana-clara.jpg"
            alt="Dra. Ana Clara Mariani"
            className="w-full rounded-[1.75rem] object-cover shadow-soft"
          />
        </div>
      </div>

    </section>
  )
}
