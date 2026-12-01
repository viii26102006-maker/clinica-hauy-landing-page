import { ArrowRight } from 'lucide-react'
import RibbonMotif from './RibbonMotif.jsx'
import { whatsappLink, WhatsAppIcon } from './WhatsAppButton.jsx'

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-parchment pt-32 pb-20 lg:pt-40 lg:pb-28">
      <RibbonMotif
        className="pointer-events-none absolute -right-10 top-24 h-40 w-[420px] opacity-20 lg:h-56 lg:w-[620px]"
        tone="#1B4A73"
      />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="reveal">
          <p className="eyebrow text-sand">Clínica Hauy Odontologia · Matão/SP desde 1984</p>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
            Quatro décadas cuidando de sorrisos com{' '}
            <span className="italic text-marine">ética e proximidade</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
            Reabilitação oral, implantes e odontologia estética com planejamento digital
            e atendimento humanizado, com hora marcada, no coração de Matão.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={whatsappLink('Olá! Gostaria de agendar uma consulta na Clínica Hauy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3.5 rounded-full bg-marine px-7 py-4 text-sm font-semibold text-porcelain shadow-[0_10px_28px_rgba(27,74,115,0.28)] transition-all duration-300 hover:bg-ink hover:scale-[1.03] hover:shadow-[0_14px_36px_rgba(27,74,115,0.4)]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] p-1.5 shadow-sm transition-transform group-hover:rotate-12">
                <WhatsAppIcon className="h-4 w-4 text-white" />
              </span>
              <span>Agendar pelo WhatsApp</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 text-skyline" />
            </a>

            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-4 text-sm font-semibold text-ink transition-all hover:bg-ink hover:text-porcelain"
            >
              Ver formas de contato
            </a>
          </div>

          <div className="mt-10 overflow-hidden rounded-[2rem] bg-white p-3 shadow-soft">
            <img
              src="/images/entrada.jpg"
              alt="Recepção da Clínica Hauy Odontologia em Matão"
              className="h-64 sm:h-80 lg:h-[340px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>

        <div className="reveal [animation-delay:150ms]">
          <div className="relative rounded-[2rem] bg-white p-3 shadow-soft">
            <img
              src="/images/equipe-recepcao.jpg"
              alt="Dr. Pedro João Hauy e equipe na recepção da Clínica Hauy"
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 hidden max-w-[220px] rounded-2xl bg-ink px-5 py-4 text-porcelain shadow-soft sm:block">
              <p className="font-display text-sm italic leading-snug">
                “Um relacionamento próximo com cada paciente, desde 1984.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
