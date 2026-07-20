import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error(
    'Faltam VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY no .env.local',
  )
}

export const supabase = createClient(url, anonKey, {
  auth: { persistSession: false },
})

export type ResultType = 'prioridade' | 'qualificada' | 'potencial' | 'sem-perfil'

export interface QuizLead {
  name: string
  phone: string
  email: string | null
  score: number
  result_type: ResultType
  tese: 'situacao_relacao'
}

export async function insertLead(lead: QuizLead): Promise<string> {
  const id = crypto.randomUUID()
  const { error } = await supabase
    .from('quiz_leads')
    .insert({ ...lead, id })
  if (error) {
    console.error('[supabase] insert lead failed', error)
    throw error
  }
  return id
}

export async function markLeadReady(leadId: string): Promise<void> {
  const { error } = await supabase.rpc('mark_lead_ready', { lead_id: leadId })
  if (error) {
    console.error('[supabase] mark_lead_ready failed', error)
  }
}
