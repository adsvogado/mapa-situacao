import { Link } from 'react-router-dom'
import { TopBar } from '@/components/Brand'
import { Footer } from '@/components/Footer'
import { DownloadPdfButton } from '@/components/DownloadPdfButton'

export default function ResultadoSemPerfil() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <TopBar />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-6 pt-20 pb-16 md:pt-28 md:pb-24 text-center md:text-left">
          <p className="text-[13px] tracking-[0.22em] uppercase text-muted mb-8">
            Seu resultado
          </p>

          <h1 className="font-serif text-[36px] leading-[1.08] md:text-[56px] md:leading-[1.02] tracking-tightish text-primary">
            Obrigada por chegar até aqui.
          </h1>

          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-text/85 max-w-prose mx-auto md:mx-0">
            <p>
              Pelo que você respondeu, neste momento o nosso atendimento
              especializado em divórcio e direito de família pode não ser o
              caminho mais adequado para a sua situação.
            </p>
            <p>
              Isso não é um julgamento — é um cuidado. Se algo mudar ou se
              você quiser conversar sobre outra situação, estaremos aqui.
            </p>
            <p>
              Cuide de você. Às vezes o primeiro passo é simplesmente nomear
              o que está sentindo.
            </p>
          </div>

          <div className="mt-10 max-w-prose mx-auto md:mx-0">
            <p className="text-[15px] leading-relaxed text-text/85 mb-4">
              Veja o Mapa do Recomeço para saber o que você pode ir fazendo
              para se proteger.
            </p>
            <div className="flex justify-center md:justify-start">
              <DownloadPdfButton />
            </div>
          </div>

          <div className="mt-12">
            <Link to="/" className="btn-ghost px-0">
              <span aria-hidden className="mr-2">&larr;</span>
              Voltar ao início
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
