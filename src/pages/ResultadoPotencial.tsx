import { useEffect } from 'react'
import { TopBar } from '@/components/Brand'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { DownloadPdfButton } from '@/components/DownloadPdfButton'
import { trackCustom } from '@/lib/pixel'

export default function ResultadoPotencial() {
  useEffect(() => {
    trackCustom('situacao_potencial')
  }, [])

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <TopBar />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="md:col-span-7 text-center md:text-left">
              <p className="text-[13px] tracking-[0.22em] uppercase text-muted mb-8">
                Seu resultado
              </p>

              <h1 className="font-serif text-[38px] leading-[1.08] md:text-[60px] md:leading-[1.02] tracking-tightish text-primary">
                Você ainda está elaborando —{' '}
                <em
                  className="not-italic italic font-medium pb-1"
                  style={{ lineHeight: 1.15 }}
                >
                  e já é corajoso.
                </em>
              </h1>

              <div className="mt-8 max-w-prose mx-auto md:mx-0 space-y-5 text-[17px] leading-relaxed text-text/85">
                <p>
                  Nem tudo está claro ainda — e tudo bem. O que você está
                  sentindo dentro do casamento merece ser levado a sério,
                  mesmo que você ainda não saiba o que quer fazer com isso.
                </p>
                <p>
                  Uma conversa com a Dra. Bruna pode te ajudar a separar o
                  que é emocional do que é jurídico, e entender quais portas
                  estão abertas para você — sem nenhuma obrigação de decidir
                  nada agora.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-center md:items-start sm:items-center gap-4">
                <WhatsAppButton label="Conversar com a Dra. Bruna" />
                <span className="text-[14px] text-muted">
                  Sem compromisso. Você decide o que faz com a informação.
                </span>
              </div>

              <div className="mt-8 max-w-prose mx-auto md:mx-0">
                <p className="text-[15px] leading-relaxed text-text/85 mb-4">
                  Veja o Mapa do Recomeço para saber o que você pode ir fazendo
                  para se proteger.
                </p>
                <div className="flex justify-center md:justify-start">
                  <DownloadPdfButton />
                </div>
              </div>
            </div>

            <aside className="md:col-span-5 md:pl-10 md:border-l md:border-surface text-center md:text-left">
              <p className="text-[13px] tracking-[0.18em] uppercase text-muted mb-4">
                Em que momento estamos te encontrando
              </p>
              <p className="font-serif italic text-[22px] leading-snug text-primary max-w-[30ch] mx-auto md:mx-0">
                "Saber as regras não obriga ninguém a jogar. Só tira o medo de
                jogar no escuro."
              </p>
              <p className="mt-6 text-[15px] leading-relaxed text-muted max-w-prose mx-auto md:mx-0">
                A conversa inicial é curta, sigilosa, e existe justamente para
                você sair com mais clareza — ainda que decida não fazer nada
                por enquanto.
              </p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
