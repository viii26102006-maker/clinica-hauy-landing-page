// Motivo assinatura: reinterpreta o laço do "h" da marca Clínica Hauy
// como um traço decorativo contínuo, usado com moderação pelo site.
export default function RibbonMotif({ className = '', tone = '#2D74AC' }) {
  return (
    <svg
      viewBox="0 0 200 60"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M2 40 C 40 5, 70 5, 100 30 C 130 55, 160 55, 198 20"
        fill="none"
        stroke={tone}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
