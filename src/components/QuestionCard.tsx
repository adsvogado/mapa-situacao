import type { Question } from '@/data/questions'

interface QuestionCardProps {
  question: Question
  selectedId: string | null
  onSelect: (optionId: string) => void
}

export function QuestionCard({
  question,
  selectedId,
  onSelect,
}: QuestionCardProps) {
  return (
    <div className="text-center md:text-left">
      <h2 className="font-serif text-[28px] md:text-[40px] leading-[1.15] md:leading-[1.1] tracking-tightish text-primary max-w-[22ch] mx-auto md:mx-0">
        {question.title}
      </h2>
      {question.helper && (
        <p className="mt-4 text-[15px] leading-relaxed text-muted max-w-prose mx-auto md:mx-0">
          {question.helper}
        </p>
      )}

      <fieldset className="mt-10 grid grid-cols-1 gap-3 text-left">
        <legend className="sr-only">{question.title}</legend>
        {question.options.map((opt) => {
          const selected = selectedId === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className="option-card"
              data-selected={selected}
              aria-pressed={selected}
            >
              <span className="flex items-center gap-4">
                <span
                  aria-hidden
                  className={`inline-block w-4 h-4 rounded-full border transition-colors flex-shrink-0 ${
                    selected
                      ? 'bg-primary border-primary'
                      : 'border-muted bg-transparent'
                  }`}
                />
                <span>{opt.label}</span>
              </span>
            </button>
          )
        })}
      </fieldset>
    </div>
  )
}
