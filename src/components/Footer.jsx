import { Instagram, Mail, Phone } from 'lucide-react'
import {
  whatsappLink,
  WhatsAppIcon,
  PHONE_PRIMARY,
  PHONE_PRIMARY_RAW,
  PHONE_SECONDARY,
  PHONE_SECONDARY_RAW
} from './WhatsAppButton.jsx'

import { INSTAGRAM_URL, EMAIL_ADDRESS } from './Contact.jsx'

export default function Footer() {
  return (
    <footer className="bg-ink py-10 text-porcelain/70 border-t border-porcelain/10">
      <div className="container-page flex flex-col gap-6 text-xs">

        {/* CONTATOS */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">

          {/* WhatsApp */}
          <a
            href={whatsappLink('Olá! Entrei em contato através do site da Clínica Hauy.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            aria-label="WhatsApp da Clínica Hauy"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          {/* Instagram */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-porcelain transition-colors"
            aria-label="Instagram da Clínica Hauy"
          >
            <Instagram size={15} className="text-skyline" />
            <span>@clinica.hauy</span>
          </a>

          {/* E-mail */}
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="flex items-center gap-1.5 hover:text-porcelain transition-colors"
            aria-label="E-mail da Clínica Hauy"
          >
            <Mail size={15} className="text-skyline" />
            <span>{EMAIL_ADDRESS}</span>
          </a>

          {/* Telefones */}
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-skyline" />

            <a
              href={`tel:+${PHONE_PRIMARY_RAW}`}
              className="hover:text-porcelain transition-colors"
            >
              {PHONE_PRIMARY}
            </a>

            <span className="text-porcelain/40">·</span>

            <a
              href={`tel:+${PHONE_SECONDARY_RAW}`}
              className="hover:text-porcelain transition-colors"
            >
              {PHONE_SECONDARY}
            </a>
          </div>

        </div>

        {/* DIREITOS AUTORAIS */}
        <div className="border-t border-porcelain/10 pt-5">
          <p>
            © {new Date().getFullYear()} Clínica Hauy Odontologia.
            Todos os direitos reservados.
          </p>

          <p className="mt-1 text-porcelain/50">
            Desenvolvido por <strong>Smart Soluções</strong>
          </p>
        </div>

      </div>
    </footer>
  )
}