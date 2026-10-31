import { createClient } from '@supabase/supabase-js'
import { staffEnv } from './env.js'

const url = String(import.meta.env.VITE_SUPABASE_URL || '')
const key = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '')

export { staffEnv }

let client

export function getSupabase() {
  if (staffEnv() !== 'anon') return null
  if (!client) {
    client = createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  }
  return client
}
