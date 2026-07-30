declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

function push(event: string, extra?: Record<string, unknown>) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...extra })
}

export function trackCustom(eventName: string): void {
  if (typeof window === 'undefined') return
  push(eventName)
}

export function trackStandard(eventName: string): void {
  if (typeof window === 'undefined') return
  push(eventName)
}

export {}
