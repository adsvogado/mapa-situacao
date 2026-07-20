declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

export function trackCustom(eventName: string): void {
  if (typeof window === 'undefined') return
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName)
  } else {
    console.info('[pixel] evento custom (fbq indisponível):', eventName)
  }
}

export function trackStandard(eventName: string): void {
  if (typeof window === 'undefined') return
  if (typeof window.fbq === 'function') {
    window.fbq('track', eventName)
  } else {
    console.info('[pixel] evento padrão (fbq indisponível):', eventName)
  }
}

export {}
