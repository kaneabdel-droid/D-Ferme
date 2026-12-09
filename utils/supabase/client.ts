import type { SupabaseClient } from '@supabase/supabase-js'
import { createLocalSupabaseBrowserClient } from '@/lib/local-engine/client-proxy'
import { createBrowserClient } from '@supabase/ssr'
import { getSupabaseUrl, getSupabaseAnonKey } from './keys'

export function createClient(): SupabaseClient<any, 'public', any> {
  if (process.env.NEXT_PUBLIC_DEMBA_LOCAL_MODE === '1') {
    return createLocalSupabaseBrowserClient() as unknown as SupabaseClient<any, 'public', any>
  }
  return createBrowserClient(getSupabaseUrl(), getSupabaseAnonKey())
}

