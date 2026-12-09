import type { SupabaseClient } from '@supabase/supabase-js'
import { createLocalSupabaseServerClient } from '@/lib/local-engine/query-engine'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { getSupabaseUrl, getSupabaseServiceRoleKey } from './keys'

// Client "service role" utilisé uniquement par les routes serveur-à-serveur
// (webhooks des prestataires de paiement) qui n'ont pas de session utilisateur
// et doivent donc contourner le RLS pour créditer l'abonnement du bon GIE.
// Ne jamais importer ce module depuis du code exécuté côté client.
export function createAdminClient(): SupabaseClient<any, 'public', any> {
  if (process.env.DEMBA_LOCAL_MODE === '1') {
    return createLocalSupabaseServerClient() as unknown as SupabaseClient<any, 'public', any>
  }
  const url = getSupabaseUrl()
  const serviceRoleKey = getSupabaseServiceRoleKey()

  if (!serviceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY manquant : requis pour administrer les accès et la démo')
  }

  return createSupabaseClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}
