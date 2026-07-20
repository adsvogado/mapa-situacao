const NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER

const DEFAULT_MESSAGE =
  'Olá, Dra. Bruna! Respondi o Mapa da Situação e gostaria de entender melhor os meus direitos.'

export function whatsappUrl(message: string = DEFAULT_MESSAGE): string {
  const digits = (NUMBER || '').replace(/\D/g, '')
  const text = encodeURIComponent(message)
  return `https://wa.me/${digits}?text=${text}`
}
