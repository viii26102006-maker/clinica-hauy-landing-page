export const PHONE_PRIMARY = '(16) 99603-6963'
export const PHONE_PRIMARY_RAW = '5516996036963'
export const PHONE_SECONDARY = '(16) 99784-1229'
export const PHONE_SECONDARY_RAW = '5516997841229'

export const WHATSAPP_URL = 'https://wa.me/5516996036963'

export function whatsappLink(customMessage = '') {
  if (customMessage) {
    return `${WHATSAPP_URL}?text=${encodeURIComponent(customMessage)}`
  }
  return WHATSAPP_URL
}

export function WhatsAppIcon({ className = 'w-5 h-5 text-white', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block ${className}`}
      {...props}
    >
      <path d="M17.472 14.382c-.301-.15-1.781-.879-2.056-.98-.275-.1-.475-.15-.675.15-.2.3-.775.98-.95 1.18-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.489-.893-.796-1.496-1.78-1.671-2.08-.175-.3-.019-.462.13-.611.136-.134.301-.35.451-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.584-.492-.505-.675-.514-.175-.009-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.026-1.05 2.5 0 1.475 1.075 2.898 1.225 3.1.15.2 2.115 3.23 5.124 4.53 3.01 1.3 3.01.867 3.56.812.55-.054 1.781-.727 2.031-1.43.25-.703.25-1.306.175-1.43-.075-.125-.275-.2-.575-.35z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.004 0C5.373 0 0 5.373 0 12.004c0 2.117.553 4.106 1.517 5.836L.055 23.513l5.856-1.488A11.948 11.948 0 0012.004 24c6.627 0 12-5.373 12-11.996C24.004 5.373 18.631 0 12.004 0zm0 21.821c-1.879 0-3.626-.525-5.123-1.433l-.367-.222-3.807.969.986-3.712-.24-.383a9.79 9.79 0 01-1.503-5.036c0-5.418 4.408-9.825 9.826-9.825 5.417 0 9.825 4.407 9.825 9.825 0 5.419-4.408 9.826-9.825 9.826z"
      />
    </svg>
  )
}

export default function WhatsAppButton() {
  return (
    <aside aria-label="Atendimento via WhatsApp" className="fixed bottom-6 right-6 z-40">
      <a
        href={whatsappLink('Olá! Gostaria de agendar uma consulta na Clínica Hauy.')}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 rounded-full bg-gradient-to-r from-[#25D366] to-[#1ebe5d] px-4 py-3 text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_14px_38px_rgba(37,211,102,0.6)] focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
        aria-label="Conversar no WhatsApp com Clínica Hauy (16) 99603-6963"
      >
        {/* WhatsApp Icon */}
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 p-1.5 shadow-inner">
          <WhatsAppIcon className="h-5 w-5 text-white" />
        </span>

        {/* Text */}
        <span className="hidden font-bold text-sm text-white sm:inline pr-1">
          Agendar no WhatsApp
        </span>
        <span className="font-bold text-sm text-white sm:hidden pr-1">
          WhatsApp
        </span>
      </a>
    </aside>
  )
}
