import { useEffect } from 'react'
import { TopBar } from '@/components/Brand'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { DownloadPdfButton } from '@/components/DownloadPdfButton'
import { trackCustom } from '@/lib/pixel'

export default function ResultadoQualificada() {
  useEffect(() => {
    trackCustom('situacao_qualificada')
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
                Você está no momento certo de buscar{' '}
                <em
                  className="not-italic italic font-medium pb-1"
                  style={{ lineHeight: 1.15 }}
                >
                  orientação.
                </em>
              </h1>

              <div className="mt-8 max-w-prose mx-auto md:mx-0 space-y-5 text-[17px] leading-relaxed text-text/85">
                <p>
                  O que você está vivendo dentro do casamento, combinado com
                  a sua situação familiar e patrimonial, torna uma conversa
                  com a Dra. Bruna muito mais do que útil — ela pode mudar
                  o desfecho do que está por vir.
                </p>
                <p>
                  Você não precisa ter tomado nenhuma decisão ainda. Só precisa
                  entender o terreno antes de precisar correr.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-center md:items-start sm:items-center gap-4">
                <WhatsAppButton label="Falar com a Dra. Bruna no WhatsApp" />
                <span className="text-[14px] text-muted">
                  Atendimento sigiloso e sem compromisso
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
                O que acontece a seguir
              </p>
              <ol className="space-y-5 text-[16px] leading-relaxed text-text/85 max-w-prose mx-auto md:mx-0">
                <li className="flex gap-4 text-left">
                  <span className="font-serif italic text-accent text-[20px] leading-none pt-1">i.</span>
                  <span>Você abre a conversa pelo WhatsApp e conta, no seu tempo, o que está vivendo.</span>
                </li>
                <li className="flex gap-4 text-left">
                  <span className="font-serif italic text-accent text-[20px] leading-none pt-1">ii.</span>
                  <span>A Dra. Bruna te ouve antes de qualquer coisa. Sem formulário, sem pressa.</span>
                </li>
                <li className="flex gap-4 text-left">
                  <span className="font-serif italic text-accent text-[20px] leading-none pt-1">iii.</span>
                  <span>Vocês alinham próximos passos: o que pode ser feito agora e o que ainda precisa amadurecer.</span>
                </li>
              </ol>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
