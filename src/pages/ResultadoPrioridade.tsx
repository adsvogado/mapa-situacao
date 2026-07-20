import { useEffect } from 'react'
import { TopBar } from '@/components/Brand'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { trackCustom } from '@/lib/pixel'

export default function ResultadoPrioridade() {
  useEffect(() => {
    trackCustom('situacao_prioridade')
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
                Sua situação pede atenção{' '}
                <em
                  className="not-italic italic font-medium pb-1"
                  style={{ lineHeight: 1.15 }}
                >
                  agora.
                </em>
              </h1>

              <div className="mt-8 max-w-prose mx-auto md:mx-0 space-y-5 text-[17px] leading-relaxed text-text/85">
                <p>
                  Pelo que você respondeu, há uma combinação de urgência,
                  complexidade patrimonial e elementos que tornam a orientação
                  jurídica imediata não apenas útil — mas necessária para
                  proteger o que é seu.
                </p>
                <p>
                  Esperar pode custar mais do que parece. A Dra. Bruna pode te
                  mostrar, nessa primeira conversa, o que já pode ser feito
                  agora para garantir sua segurança jurídica.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-center md:items-start sm:items-center gap-4">
                <WhatsAppButton label="Falar com a Dra. Bruna agora" />
                <span className="text-[14px] text-muted">
                  Atendimento sigiloso e prioritário
                </span>
              </div>
            </div>

            <aside className="md:col-span-5 md:pl-10 md:border-l md:border-surface text-center md:text-left">
              <p className="text-[13px] tracking-[0.18em] uppercase text-muted mb-4">
                O que acontece a seguir
              </p>
              <ol className="space-y-5 text-[16px] leading-relaxed text-text/85 max-w-prose mx-auto md:mx-0">
                <li className="flex gap-4 text-left">
                  <span className="font-serif italic text-accent text-[20px] leading-none pt-1">i.</span>
                  <span>Você abre a conversa pelo WhatsApp e conta o que está vivendo, no seu tempo.</span>
                </li>
                <li className="flex gap-4 text-left">
                  <span className="font-serif italic text-accent text-[20px] leading-none pt-1">ii.</span>
                  <span>A Dra. Bruna avalia sua situação e já indica quais medidas podem ser tomadas de imediato.</span>
                </li>
                <li className="flex gap-4 text-left">
                  <span className="font-serif italic text-accent text-[20px] leading-none pt-1">iii.</span>
                  <span>Você sai da primeira conversa com clareza sobre o que fazer — e com quem contar.</span>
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
