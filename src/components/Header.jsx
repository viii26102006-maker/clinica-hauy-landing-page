import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { whatsappLink, WhatsAppIcon } from './WhatsAppButton.jsx'

const LINKS = [
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#tecnologia', label: 'Tecnologia' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#historia', label: 'Nossa história' },
  { href: '#contato', label: 'Contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? 'bg-porcelain/95 shadow-[0_1px_0_0_rgba(19,37,57,0.08)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="container-page flex items-center justify-between py-3">
        <a href="#topo" className="flex items-center gap-2">
          <img
            src="/images/logo.png"
            alt="Clínica Hauy Odontologia"
            className="h-10 sm:h-12 lg:h-14 w-auto object-contain mix-blend-multiply transition-transform hover:scale-105"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-marine"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappLink('Olá! Gostaria de agendar uma consulta na Clínica Hauy.')}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-marine px-5 py-2.5 text-xs font-semibold text-porcelain shadow-sm transition-all duration-200 hover:bg-ink hover:scale-105 lg:inline-flex"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366] p-0.5">
            <WhatsAppIcon className="h-3.5 w-3.5 text-white" />
          </span>
          <span>Agendar avaliação</span>
        </a>

        <button
          className="lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-porcelain lg:hidden">
          <nav className="container-page flex flex-col gap-4 py-6">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-ink/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href={whatsappLink('Olá! Gostaria de agendar uma consulta na Clínica Hauy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-marine px-5 py-3 text-center text-sm font-semibold text-porcelain shadow-sm"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366] p-0.5">
                <WhatsAppIcon className="h-3.5 w-3.5 text-white" />
              </span>
              <span>Agendar avaliação</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
