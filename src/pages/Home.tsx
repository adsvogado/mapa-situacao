import { useEffect, useRef, useState } from 'react'
import { Quiz } from '@/components/Quiz'
import { TopBar } from '@/components/Brand'
import { Footer } from '@/components/Footer'

function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative w-full" aria-labelledby="hero-title">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-7 text-center md:text-left">
            <p className="text-[13px] tracking-[0.22em] uppercase text-muted mb-8">
              Mapa do Recomeço
            </p>

            <h1
              id="hero-title"
              className="font-serif text-[40px] leading-[1.08] md:text-[64px] md:leading-[1.02] tracking-tightish text-primary"
            >
              O que você está vivendo{' '}
              <em
                className="not-italic italic font-medium pb-1"
                style={{ lineHeight: 1.15 }}
              >
                importa
              </em>{' '}
              mais do que você pensa.
            </h1>

            <p className="mt-7 mx-auto md:mx-0 max-w-prose text-[17px] md:text-[18px] leading-relaxed text-text/85">
              Seis perguntas sobre a sua realidade dentro do casamento. Sem
              julgamento. No final, você entende quais caminhos o direito te
              oferece — e se faz sentido conversar com a Dra. Bruna.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center md:items-start sm:items-center gap-4">
              <button type="button" onClick={onStart} className="btn-pill">
                Começar o mapa
              </button>
              <span className="text-[14px] text-muted">
                Leva cerca de 2 minutos
              </span>
            </div>
          </div>

          <aside className="md:col-span-5 md:pl-10 md:border-l md:border-surface text-center md:text-left">
            <div className="relative mx-auto w-full max-w-[260px] md:max-w-full">
              <div
                className="absolute -bottom-3 -right-3 h-full w-full border border-accent/40"
                aria-hidden="true"
              />
              <img
                src="https://kusumotoadvogados.com.br/wp-content/uploads/2025/09/DE3A5066-1-1.jpg"
                alt="Dra. Bruna Kusumoto, advogada de família"
                width={720}
                height={900}
                className="relative w-full object-cover"
              />
            </div>
            <p className="mt-8 font-serif italic text-[18px] leading-snug text-primary max-w-[34ch] mx-auto md:mx-0">
              "Você não precisa ter certeza para buscar clareza."
            </p>
            <p className="mt-4 text-[13px] tracking-[0.16em] uppercase text-muted">
              Dra. Bruna Kusumoto
            </p>
            <p className="text-[13px] text-muted mt-1">
              Advocacia em direito de família
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [started, setStarted] = useState(false)
  const quizRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (started && quizRef.current) {
      quizRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [started])

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <TopBar />
      <main className="flex-1">
        {!started ? (
          <Hero onStart={() => setStarted(true)} />
        ) : (
          <div ref={quizRef}>
            <Quiz onExit={() => setStarted(false)} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
