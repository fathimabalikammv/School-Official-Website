const url = String(import.meta.env.VITE_SUPABASE_URL || '')
const key = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '')

function jwtRole(token) {
  const part = token.split('.')[1]
  if (!part) return null
  try {
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
    return JSON.parse(atob(padded)).role ?? null
  } catch {
    return null
  }
}

export function staffEnv() {
  if (!url.startsWith('https://') || key.length < 20) return 'missing'
  if (key.startsWith('sb_secret_')) return 'service'
  const role = jwtRole(key)
  if (role === 'service_role') return 'service'
  if (role === 'anon' || key.startsWith('sb_publishable_')) return 'anon'
  return 'missing'
}

export function isLive() {
  return staffEnv() === 'anon'
}
