import { markLeadReady } from '@/lib/supabase'
import { trackCustom } from '@/lib/pixel'

const PDF_URL = '/mapa-do-recomeco.pdf'
const PDF_FILENAME = 'mapa-do-recomeco.pdf'
const LEAD_ID_KEY = 'mapa_recomeco_lead_id'
const SIGNAL_FIRED_KEY = 'mapa_recomeco_signal_fired'

interface DownloadPdfButtonProps {
  label?: string
}

export function DownloadPdfButton({
  label = 'Baixar o Mapa do Recomeço',
}: DownloadPdfButtonProps) {
  function handleClick() {
    let alreadyFired = false
    try {
      alreadyFired = window.localStorage.getItem(SIGNAL_FIRED_KEY) === '1'
    } catch {
      // sem localStorage
    }

    if (alreadyFired) return

    trackCustom('situacao_pronto_para_contato')

    let leadId: string | null = null
    try {
      leadId = window.localStorage.getItem(LEAD_ID_KEY)
      window.localStorage.setItem(SIGNAL_FIRED_KEY, '1')
    } catch {
      // sem localStorage
    }

    if (leadId) {
      void markLeadReady(leadId)
    }
  }

  return (
    <a
      href={PDF_URL}
      download={PDF_FILENAME}
      onClick={handleClick}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-pill text-white font-medium text-[15px] tracking-tightish bg-[#C5523A] hover:bg-[#A8442F] active:translate-y-px transition-colors"
    >
      <svg
        aria-hidden
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 2.5v8" />
        <path d="M4.5 7l3.5 3.5L11.5 7" />
        <path d="M2.5 13.5h11" />
      </svg>
      {label}
    </a>
  )
}
