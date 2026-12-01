import { ArrowUpRight, Instagram, Mail, MapPin, Navigation, Phone, PhoneCall, Star } from 'lucide-react'
import { whatsappLink, WhatsAppIcon, PHONE_PRIMARY, PHONE_PRIMARY_RAW, PHONE_SECONDARY, PHONE_SECONDARY_RAW } from './WhatsAppButton.jsx'

export const GOOGLE_BUSINESS_LINK = 'https://share.google/qBIYPbnLKOvxvta5o'
export const INSTAGRAM_URL = 'https://www.instagram.com/clinica.hauy/reels/'
export const EMAIL_ADDRESS = 'edilainehauy@icloud.com'
export const ADDRESS_TEXT = 'Rua Cesário Motta, 1046 – Centro, Matão/SP'

export default function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-ink py-24 text-porcelain">
      {/* Subtle ambient light */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-marine/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#25D366]/10 blur-3xl" />

      <div className="container-page relative z-10 grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow text-skyline">Atendimento & Localização</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-porcelain">
            Estamos no centro de Matão, esperando por você
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-porcelain/70">
            Agende sua avaliação e conheça de perto a estrutura e o cuidado que
            marcam a Clínica Hauy há mais de 40 anos.
          </p>

          {/* Address card */}
          <div className="mt-7 flex items-start gap-3.5 rounded-xl border border-porcelain/10 bg-porcelain/5 p-4 text-sm text-porcelain/90 backdrop-blur-sm">
            <MapPin size={20} className="mt-0.5 shrink-0 text-skyline" />
            <div>
              <p className="font-semibold text-porcelain">{ADDRESS_TEXT}</p>
              <p className="text-xs text-porcelain/60 mt-0.5">CEP 15990-050 · Fácil acesso com estacionamento no local</p>
            </div>
          </div>

          {/* Contact Action Buttons */}
          <div className="mt-8 flex flex-col gap-4">
            {/* Distinct WhatsApp Primary CTA Card */}
            <a
              href={whatsappLink('Olá! Gostaria de agendar uma avaliação na Clínica Hauy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#25D366]/40 bg-gradient-to-r from-[#25D366]/20 via-[#25D366]/10 to-porcelain/5 p-4 sm:p-5 shadow-[0_8px_30px_rgba(37,211,102,0.15)] transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366]/25 hover:shadow-[0_12px_36px_rgba(37,211,102,0.3)] hover:scale-[1.01]"
              aria-label="Agendar consulta pelo WhatsApp (16) 99603-6963"
            >
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] p-2.5 shadow-md transition-transform group-hover:scale-110">
                  <WhatsAppIcon className="h-full w-full text-white" />
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-300 border-2 border-ink" />
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      WhatsApp Principal
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-500/30">
                      Resposta rápida
                    </span>
                  </div>
                  <p className="font-display text-lg sm:text-xl font-bold text-porcelain group-hover:text-emerald-300 transition-colors">
                    {PHONE_PRIMARY}
                  </p>
                  <p className="text-xs text-porcelain/65">
                    Clique para iniciar conversa e agendar sua consulta
                  </p>
                </div>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-porcelain transition-all group-hover:bg-[#25D366] group-hover:text-ink group-hover:translate-x-1">
                <ArrowUpRight size={20} />
              </div>
            </a>

            {/* Direct Phone Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:+${PHONE_PRIMARY_RAW}`}
                className="flex items-center gap-3 rounded-xl border border-porcelain/10 bg-porcelain/5 px-4 py-3 text-sm text-porcelain transition-all hover:bg-porcelain/10 hover:border-skyline/40"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-skyline/15 text-skyline">
                  <PhoneCall size={16} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-porcelain/50 font-semibold">Ligar Recepção</p>
                  <p className="font-semibold text-porcelain">{PHONE_PRIMARY}</p>
                </div>
              </a>

              <a
                href={`tel:+${PHONE_SECONDARY_RAW}`}
                className="flex items-center gap-3 rounded-xl border border-porcelain/10 bg-porcelain/5 px-4 py-3 text-sm text-porcelain transition-all hover:bg-porcelain/10 hover:border-skyline/40"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sand/15 text-sand">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-porcelain/50 font-semibold">Linha Direta</p>
                  <p className="font-semibold text-porcelain">{PHONE_SECONDARY}</p>
                </div>
              </a>
            </div>

            {/* Social & Email Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-porcelain/10 bg-porcelain/5 px-4 py-2.5 text-xs font-semibold text-porcelain transition-all hover:bg-porcelain/15 hover:text-skyline"
              >
                <Instagram size={15} className="text-skyline" />
                <span>@clinica.hauy</span>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="inline-flex items-center gap-2 rounded-xl border border-porcelain/10 bg-porcelain/5 px-4 py-2.5 text-xs font-semibold text-porcelain transition-all hover:bg-porcelain/15 hover:text-skyline"
              >
                <Mail size={15} className="text-skyline" />
                <span>{EMAIL_ADDRESS}</span>
              </a>
            </div>

            {/* Google Maps and Review Action */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={GOOGLE_BUSINESS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-skyline/30 bg-skyline/10 px-5 py-2.5 text-xs font-semibold text-skyline transition-all hover:bg-skyline hover:text-ink"
              >
                <Navigation size={14} />
                <span>Como chegar (Google Maps)</span>
              </a>
              <a
                href={GOOGLE_BUSINESS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-5 py-2.5 text-xs font-semibold text-[#F59E0B] transition-all hover:bg-[#F59E0B] hover:text-ink"
              >
                <Star size={14} className="fill-current" />
                <span>5.0 ★ no Google (Ver avaliações)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Map column */}
        <div className="overflow-hidden rounded-3xl border border-porcelain/20 bg-white shadow-2xl">
          <iframe
            title="Localização da Clínica Hauy em Matão/SP"
            src="https://www.google.com/maps?q=Rua+Ces%C3%A1rio+Motta%2C+1046%2C+Mat%C3%A3o+-+SP&output=embed"
            className="h-[380px] sm:h-[440px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
