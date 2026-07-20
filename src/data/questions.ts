export interface Option {
  id: string
  label: string
  points: number
  gate?: 'fail'
}

export interface Question {
  id: string
  index: number
  title: string
  helper?: string
  options: Option[]
}

export const questions: Question[] = [
  {
    id: 'p1',
    index: 1,
    title: 'Você está casada ou em união estável?',
    helper: 'Essa pergunta define a base jurídica do atendimento, por isso vem primeiro.',
    options: [
      { id: 'p1-sim', label: 'Sim', points: 10 },
      { id: 'p1-nao', label: 'Não', points: 0, gate: 'fail' },
    ],
  },
  {
    id: 'p2',
    index: 2,
    title: 'O que mais descreve o que você está vivendo dentro do casamento hoje?',
    options: [
      { id: 'p2-invisivel', label: 'Sinto que sou invisível — ignorada ou desvalorizada', points: 15 },
      { id: 'p2-conflito', label: 'Há conflitos frequentes ou situações de violência', points: 25 },
      { id: 'p2-presa', label: 'Me sinto presa, mas com medo do que vem depois', points: 20 },
      { id: 'p2-obrigacao', label: 'Vivemos juntos por obrigação — sem afeto real', points: 15 },
    ],
  },
  {
    id: 'p3',
    index: 3,
    title: 'Vocês têm filhos que dependem de você?',
    options: [
      { id: 'p3-menores', label: 'Sim, menores de 18 anos', points: 30 },
      { id: 'p3-maiores', label: 'Sim, maiores de 18', points: 15 },
      { id: 'p3-nao', label: 'Não temos filhos', points: 5 },
    ],
  },
  {
    id: 'p4',
    index: 4,
    title: 'Como você está em relação a uma possível separação?',
    options: [
      { id: 'p4-decidi', label: 'Já decidi que preciso sair', points: 25 },
      { id: 'p4-pensando', label: 'Estou pensando seriamente nisso', points: 15 },
      { id: 'p4-naosei', label: 'Ainda não sei ao certo', points: 5 },
    ],
  },
  {
    id: 'p5',
    index: 5,
    title: 'Qual é a principal ocupação do seu marido ou companheiro?',
    options: [
      { id: 'p5-empresario', label: 'Empresário, sócio ou dono de negócio', points: 30 },
      { id: 'p5-liberal', label: 'Profissional liberal (médico, advogado, engenheiro...)', points: 25 },
      { id: 'p5-gestao', label: 'Funcionário público ou CLT com cargo de gestão', points: 15 },
      { id: 'p5-geral', label: 'Autônomo, CLT geral ou trabalho informal', points: 5 },
    ],
  },
  {
    id: 'p6',
    index: 6,
    title: 'Vocês têm bens em comum?',
    helper: 'Imóveis, veículos, investimentos, participação em empresa...',
    options: [
      { id: 'p6-imoveis', label: 'Sim, imóveis ou investimentos', points: 20 },
      { id: 'p6-alguns', label: 'Temos alguns bens, não muito', points: 10 },
      { id: 'p6-nada', label: 'Não temos nada formal em comum', points: 3 },
    ],
  },
]

export const TOTAL_QUESTIONS = questions.length
