import { useState } from 'react'

export interface LeadData {
  name: string
  phone: string
  email: string
}

interface FormLeadProps {
  onSubmit: (data: LeadData) => Promise<void>
}

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export function FormLead({ onSubmit }: FormLeadProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const phoneDigits = phone.replace(/\D/g, '')
  const canSubmit =
    name.trim().length >= 2 && phoneDigits.length >= 10 && !submitting

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    setSubmitting(true)
    setError(null)
    try {
      await onSubmit({
        name: name.trim(),
        phone: phoneDigits,
        email: email.trim(),
      })
    } catch {
      setError('Não foi possível enviar agora. Tente novamente em instantes.')
      setSubmitting(false)
    }
  }

  return (
    <div className="text-center md:text-left">
      <h2 className="font-serif text-[32px] md:text-[44px] leading-[1.1] md:leading-[1.05] tracking-tightish text-primary max-w-[20ch] mx-auto md:mx-0">
        Quase lá.
      </h2>
      <p className="mt-4 text-[16px] md:text-[17px] leading-relaxed text-text/85 max-w-prose mx-auto md:mx-0">
        Para te entregar o resultado de forma cuidadosa e poder retomar essa
        conversa quando você quiser, preciso de três informações.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid gap-5 max-w-xl mx-auto md:mx-0 text-left"
        noValidate
      >
        <div>
          <label htmlFor="name" className="label">
            Como podemos te chamar
          </label>
          <input
            id="name"
            type="text"
            autoComplete="given-name"
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu primeiro nome"
            required
          />
        </div>

        <div>
          <label htmlFor="phone" className="label">
            WhatsApp
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            className="field"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            placeholder="(11) 91234-5678"
            required
          />
          <p className="mt-2 text-[13px] text-muted">
            Esse é o canal por onde a Dra. Bruna vai te responder.
          </p>
        </div>

        <div>
          <label htmlFor="email" className="label">
            E-mail{' '}
            <span className="text-muted font-normal">(opcional)</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@email.com"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="text-[14px] text-primary bg-surface px-4 py-3 rounded"
          >
            {error}
          </p>
        )}

        <div className="mt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button type="submit" disabled={!canSubmit} className="btn-pill">
            {submitting ? 'Enviando...' : 'Ver meu resultado'}
          </button>
          <span className="text-[13px] text-muted max-w-[28ch]">
            Seus dados ficam comigo. Não compartilho com ninguém.
          </span>
        </div>
      </form>
    </div>
  )
}
