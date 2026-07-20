import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { questions } from '@/data/questions'
import { QuestionCard } from './QuestionCard'
import { ProgressBar } from './ProgressBar'
import { FormLead, type LeadData } from './FormLead'
import { classify, pathFor } from '@/lib/score'
import { insertLead } from '@/lib/supabase'
import { trackStandard } from '@/lib/pixel'

type Answers = Record<string, string>

interface QuizProps {
  onExit: () => void
}

export function Quiz({ onExit }: QuizProps) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [showForm, setShowForm] = useState(false)
  const navigate = useNavigate()

  const current = questions[step]
  const selectedId = answers[current?.id ?? ''] ?? null

  const score = useMemo(() => {
    let total = 0
    for (const q of questions) {
      const chosenId = answers[q.id]
      if (!chosenId) continue
      const opt = q.options.find((o) => o.id === chosenId)
      if (opt) total += opt.points
    }
    return total
  }, [answers])

  function handleSelect(optionId: string) {
    const opt = current.options.find((o) => o.id === optionId)
    if (!opt) return
    const nextAnswers = { ...answers, [current.id]: optionId }
    setAnswers(nextAnswers)

    if (opt.gate === 'fail') {
      navigate(pathFor('sem-perfil'), { replace: true })
      return
    }

    setTimeout(() => {
      if (step < questions.length - 1) {
        setStep(step + 1)
      } else {
        setShowForm(true)
      }
    }, 220)
  }

  function handleBack() {
    if (showForm) {
      setShowForm(false)
      return
    }
    if (step === 0) {
      onExit()
      return
    }
    setStep(step - 1)
  }

  async function handleSubmitLead(data: LeadData) {
    const result = classify(score, false)
    const leadId = await insertLead({
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      score,
      result_type: result,
      tese: 'situacao_relacao',
    })
    try {
      window.localStorage.setItem('mapa_recomeco_lead_id', leadId)
    } catch {
      // localStorage indisponivel
    }
    trackStandard('Lead')
    navigate(pathFor(result))
  }

  return (
    <section
      className="w-full"
      aria-labelledby={showForm ? 'form-title' : current?.id}
    >
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-20">
        <div className="mb-12">
          <ProgressBar
            current={showForm ? questions.length : step + 1}
            total={questions.length}
          />
        </div>

        {showForm ? (
          <FormLead onSubmit={handleSubmitLead} />
        ) : (
          <QuestionCard
            question={current}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        )}

        <div className="mt-12 flex items-center justify-center md:justify-start">
          <button type="button" onClick={handleBack} className="btn-ghost px-0">
            <span aria-hidden className="mr-2">&larr;</span>
            Voltar
          </button>
        </div>
      </div>
    </section>
  )
}
