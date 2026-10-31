import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { staffEnv } from './env.js'
import { getSupabase } from './supabase.js'

const ACTIVE_KEY = 'fb-staff-active'
const IDLE_MS = 8 * 60 * 60 * 1000

const StaffContext = createContext(null)

function readActivity() {
  try {
    return Number(localStorage.getItem(ACTIVE_KEY) || 0)
  } catch {
    return 0
  }
}

function staleActivity() {
  const then = readActivity()
  return then > 0 && Date.now() - then > IDLE_MS
}

export function markStaffActivity() {
  try {
    localStorage.setItem(ACTIVE_KEY, String(Date.now()))
  } catch {
    /* private browsing can block storage */
  }
}

function clearStaffActivity() {
  try {
    localStorage.removeItem(ACTIVE_KEY)
  } catch {
    /* private browsing can block storage */
  }
}

async function loadStaff(session) {
  const supabase = getSupabase()
  const [assurance, factors, profile] = await Promise.all([
    supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
    supabase.auth.mfa.listFactors(),
    supabase.from('profiles').select('id, role, display_name').eq('id', session.user.id).maybeSingle(),
  ])
  return {
    assurance: assurance.data?.currentLevel ?? 'aal1',
    factor: factors.data?.totp?.[0] ?? null,
    factorError: factors.error?.message || assurance.error?.message || '',
    profile: profile.data,
    profileError: profile.error?.message || '',
  }
}

export function StaffProvider({ children }) {
  const env = staffEnv()
  const [ready, setReady] = useState(env !== 'anon')
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState('')
  const [factor, setFactor] = useState(null)
  const [factorError, setFactorError] = useState('')
  const [assurance, setAssurance] = useState(null)
  const [staffLoading, setStaffLoading] = useState(false)
  const [banner, setBanner] = useState('')
  const [idlePending, setIdlePending] = useState(false)
  const ending = useRef(false)

  useEffect(() => {
    const supabase = getSupabase()
    if (!supabase) return undefined
    let ignore = false
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      if (ignore) return
      if (!next) {
        ending.current = false
        setSession(null)
        setProfile(null)
        setFactor(null)
        setAssurance(null)
        setReady(true)
        return
      }
      if (ending.current) return
      if (staleActivity()) {
        setSession(null)
        setIdlePending(true)
        setReady(true)
        return
      }
      if (!readActivity()) markStaffActivity()
      setSession(next)
      setReady(true)
    })
    return () => {
      ignore = true
      data.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!idlePending) return undefined
    const supabase = getSupabase()
    ending.current = true
    clearStaffActivity()
    setBanner('You were signed out after eight hours without activity.')
    let ignore = false
    supabase?.auth.signOut({ scope: 'global' }).finally(() => {
      if (!ignore) setIdlePending(false)
    })
    return () => {
      ignore = true
    }
  }, [idlePending])

  useEffect(() => {
    if (!session) {
      setStaffLoading(false)
      return undefined
    }
    let ignore = false
    setStaffLoading(true)
    loadStaff(session)
      .then((result) => {
        if (ignore) return
        setAssurance(result.assurance)
        setFactor(result.factor)
        setFactorError(result.factorError)
        setProfile(result.profile)
        setProfileError(result.profileError)
      })
      .catch(() => {
        if (ignore) return
        setProfileError('The staff profile could not be loaded.')
      })
      .finally(() => {
        if (!ignore) setStaffLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [session])

  useEffect(() => {
    if (!session) return undefined
    const bump = () => {
      if (staleActivity()) {
        setSession(null)
        setIdlePending(true)
        return
      }
      const then = readActivity()
      if (!then || Date.now() - then > 60_000) markStaffActivity()
    }
    window.addEventListener('pointerdown', bump)
    window.addEventListener('keydown', bump)
    document.addEventListener('visibilitychange', bump)
    const timer = window.setInterval(bump, 60_000)
    return () => {
      window.removeEventListener('pointerdown', bump)
      window.removeEventListener('keydown', bump)
      document.removeEventListener('visibilitychange', bump)
      window.clearInterval(timer)
    }
  }, [session])

  async function signIn(email, password) {
    const supabase = getSupabase()
    setBanner('')
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (error) {
      const missed = /fetch|network|failed to fetch/i.test(error.message)
      throw new Error(
        missed
          ? 'The school database could not be reached.'
          : 'The email or password was not accepted.',
      )
    }
    markStaffActivity()
  }

  async function verifyCode(code) {
    const supabase = getSupabase()
    if (!factor) throw new Error('This account has no authenticator yet.')
    const challenge = await supabase.auth.mfa.challenge({ factorId: factor.id })
    if (challenge.error) throw new Error('That code was not accepted.')
    const verified = await supabase.auth.mfa.verify({
      factorId: factor.id,
      challengeId: challenge.data.id,
      code: code.replace(/\s/g, ''),
    })
    if (verified.error) throw new Error('That code was not accepted.')
    markStaffActivity()
    const next = await loadStaff(session)
    setAssurance(next.assurance)
    setFactor(next.factor)
    setFactorError(next.factorError)
    setProfile(next.profile)
    setProfileError(next.profileError)
  }

  async function reloadStaff() {
    if (!session) return
    const next = await loadStaff(session)
    setAssurance(next.assurance)
    setFactor(next.factor)
    setFactorError(next.factorError)
    setProfile(next.profile)
    setProfileError(next.profileError)
  }

  async function signOut() {
    const supabase = getSupabase()
    clearStaffActivity()
    setBanner('')
    try {
      if (supabase) await supabase.auth.signOut({ scope: 'global' })
    } finally {
      setSession(null)
      setProfile(null)
      setFactor(null)
      setAssurance(null)
    }
  }

  const needsChallenge = Boolean(session && factor && assurance !== 'aal2')
  const needsEnroll = Boolean(session && !factor && !factorError && profile)

  const value = useMemo(
    () => ({
      env,
      ready,
      session,
      profile,
      profileError,
      factor,
      factorError,
      assurance,
      staffLoading,
      banner,
      needsChallenge,
      needsEnroll,
      signIn,
      verifyCode,
      reloadStaff,
      signOut,
    }),
    [
      env,
      ready,
      session,
      profile,
      profileError,
      factor,
      factorError,
      assurance,
      staffLoading,
      banner,
      needsChallenge,
      needsEnroll,
    ],
  )

  return <StaffContext.Provider value={value}>{children}</StaffContext.Provider>
}

export function useStaff() {
  const value = useContext(StaffContext)
  if (!value) throw new Error('useStaff must be used inside StaffProvider')
  return value
}
