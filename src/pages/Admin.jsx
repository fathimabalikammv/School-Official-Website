import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { SECTIONS } from '../content.js'
import { applyMeta } from '../meta.js'
import { PUBLIC_NAME } from '../site.js'
import { getSupabase } from '../supabase.js'
import { useStaff } from '../staff.jsx'

const ACTIONS = {
  create: 'Created',
  publish: 'Published',
  unpublish: 'Unpublished',
  correct: 'Corrected',
  withdraw: 'Withdrawn',
  role_change: 'Role change',
}

function roleLabel(role) {
  if (role === 'super_admin') return 'Super admin'
  if (role === 'content_manager') return 'IT staff'
  return 'Staff'
}

function when(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

function localeLabel(code) {
  if (code === 'en') return 'English'
  if (code === 'si') return 'සිංහල'
  if (code === 'ta') return 'தமிழ்'
  return ''
}

export function AdminApp() {
  const staff = useStaff()
  const location = useLocation()

  useEffect(() => {
    document.documentElement.lang = 'en'
    applyMeta({ title: 'Staff', path: '/admin', index: false })
  }, [])

  if (!staff.ready || (staff.session && staff.staffLoading)) {
    return (
      <AdminFrame>
        <h1>Staff</h1>
        <p>Checking the staff session.</p>
      </AdminFrame>
    )
  }

  if (staff.env === 'service') {
    return (
      <AdminFrame>
        <h1>Staff</h1>
        <p className="measure">
          This copy is pointed at a service-role key. The website must use the anon key. Nothing
          was connected, and this page will not sign in.
        </p>
        <p>
          <Link to="/en">Back to the school site</Link>
        </p>
      </AdminFrame>
    )
  }

  if (!staff.session) {
    return (
      <AdminFrame>
        <SignIn />
      </AdminFrame>
    )
  }

  if (staff.profileError || !staff.profile) {
    return (
      <AdminFrame>
        <h1>Staff</h1>
        <p className="measure">
          {staff.profileError
            ? 'The staff profile could not be loaded, so the staff pages stay closed.'
            : 'This sign-in has no staff profile, so the staff pages stay closed.'}
        </p>
        <p>
          <button type="button" className="button-primary" onClick={() => staff.signOut()}>
            Sign out
          </button>
        </p>
      </AdminFrame>
    )
  }

  if (staff.factorError) {
    return (
      <AdminFrame>
        <h1>Staff</h1>
        <p className="measure">The authenticator check could not be completed.</p>
        <p>
          <button type="button" className="button-primary" onClick={() => staff.signOut()}>
            Sign out
          </button>
        </p>
      </AdminFrame>
    )
  }

  if (staff.needsChallenge) {
    return (
      <AdminFrame>
        <MfaChallenge />
      </AdminFrame>
    )
  }

  if (staff.needsEnroll && location.pathname !== '/admin/account') {
    return <Navigate to="/admin/account" replace />
  }

  return (
    <AdminFrame profile={staff.profile} signedIn>
      <Outlet />
    </AdminFrame>
  )
}

function AdminFrame({ children, profile, signedIn }) {
  const staff = useStaff()
  return (
    <div className="admin">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="admin-bar">
        <div className="admin-bar-inner">
          <p className="admin-bar-brand">{PUBLIC_NAME}</p>
          <p>Staff Portal</p>
          {profile ? <p className="admin-bar-role">{roleLabel(profile.role)}</p> : null}
        </div>
      </header>
      {signedIn && profile ? <AdminNav role={profile.role} enrollOnly={!staff.factor} /> : null}
      <main id="content" className="admin-main">
        {children}
      </main>
    </div>
  )
}

function AdminNav({ role, enrollOnly }) {
  const staff = useStaff()
  const links = enrollOnly
    ? [['/admin/account', 'Account']]
    : [
        ['/admin', 'Overview'],
        ...SECTIONS.map((section) => [`/admin/${section.path}`, section.title]),
        ['/admin/facts', 'Highlights'],
        ['/admin/inquiries', 'Inquiries'],
        ['/admin/audit', 'History'],
        ['/admin/account', 'Account'],
        ...(role === 'super_admin' ? [['/admin/roles', 'Roles']] : []),
      ]

  return (
    <nav className="admin-nav" aria-label="Staff">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to} end={to === '/admin'}>
          {label}
        </NavLink>
      ))}
      <span className="nav-spacer" />
      <Link to="/en">School site</Link>
      <button type="button" className="text-button" onClick={() => staff.signOut()}>
        Sign out
      </button>
    </nav>
  )
}

function SignIn() {
  const staff = useStaff()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const connected = staff.env === 'anon'

  async function onSubmit(event) {
    event.preventDefault()
    if (!connected) return
    setError('')
    setPending(true)
    try {
      await staff.signIn(email, password)
    } catch (err) {
      setError(err.message)
    } finally {
      setPassword('')
      setPending(false)
    }
  }

  return (
    <div className="measure">
      <h1>Staff</h1>
      {staff.banner ? <p>{staff.banner}</p> : null}
      {connected ? (
        <p>Sign in with the account created in the Supabase dashboard. There is no registration on this site.</p>
      ) : (
        <p>
          Sign-in needs the school database. The project address and the anon key are not set in
          this copy, so this form does not send the password. There is no registration on this site.
        </p>
      )}
      <form className="notice-form" onSubmit={onSubmit}>
        <label htmlFor="staff-email">
          Email
          <input
            id="staff-email"
            type="email"
            autoComplete="username"
            value={email}
            disabled={!connected || pending}
            onChange={(event) => setEmail(event.target.value)}
            required={connected}
          />
        </label>
        <label htmlFor="staff-password">
          Password
          <input
            id="staff-password"
            type="password"
            autoComplete="current-password"
            value={password}
            disabled={!connected || pending}
            onChange={(event) => setPassword(event.target.value)}
            required={connected}
          />
        </label>
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="button-primary" type="submit" disabled={!connected || pending}>
          {pending ? 'Signing in' : 'Sign in'}
        </button>
      </form>
      <p>
        <Link to="/en">Back to the school site</Link>
      </p>
    </div>
  )
}

function MfaChallenge() {
  const staff = useStaff()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setError('')
    setPending(true)
    try {
      await staff.verifyCode(code)
      setCode('')
    } catch (err) {
      setError(err.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="measure">
      <h1>Authenticator</h1>
      <p>Enter the code from your authenticator. The other staff pages stay closed until this code is accepted.</p>
      <form className="notice-form" onSubmit={onSubmit}>
        <label htmlFor="staff-code">
          Code
          <input
            id="staff-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            required
          />
        </label>
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="button-primary" type="submit" disabled={pending}>
          Continue
        </button>
      </form>
      <p>
        <button type="button" className="text-button" onClick={() => staff.signOut()}>
          Sign out
        </button>
      </p>
    </div>
  )
}

export function AdminHome() {
  const { profile } = useStaff()
  return (
    <div>
      <h1>Overview</h1>
      <p className="measure">
        Signed in as {profile.display_name}, {roleLabel(profile.role)}. Each language is drafted and
        published on its own.
      </p>
      <ul className="admin-links">
        {SECTIONS.map((section) => (
          <li key={section.path}>
            <Link className="row-link" to={`/admin/${section.path}`}>
              <strong>{section.title}</strong>
              <span className="meta">{section.note}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link className="row-link" to="/admin/facts">
            <strong>Highlights</strong>
            <span className="meta">The numbers on the homepage. Each language has its own label.</span>
          </Link>
        </li>
        <li>
          <Link className="row-link" to="/admin/inquiries">
            <strong>Inquiries</strong>
            <span className="meta">Messages sent from the contact form.</span>
          </Link>
        </li>
        <li>
          <Link className="row-link" to="/admin/audit">
            <strong>History</strong>
            <span className="meta">Publish, correct, and withdraw records.</span>
          </Link>
        </li>
      </ul>
    </div>
  )
}

export function InquiriesPage() {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  useEffect(() => {
    let ignore = false
    getSupabase()
      .from('inquiries')
      .select('id, created_at, name, email, message, locale, handled_at')
      .order('created_at', { ascending: false })
      .then(({ data, error: queryError }) => {
        if (ignore) return
        if (queryError) setError('The inquiries could not be loaded.')
        else setRows(data || [])
      })
    return () => {
      ignore = true
    }
  }, [])

  async function markHandled(id) {
    setBusy(id)
    setError('')
    const { data, error: updateError } = await getSupabase()
      .from('inquiries')
      .update({ handled_at: new Date().toISOString() })
      .eq('id', id)
      .select('id, handled_at')
      .maybeSingle()
    setBusy('')
    if (updateError || !data) {
      setError('That inquiry was not marked.')
      return
    }
    setRows((current) => current.map((row) => (row.id === id ? { ...row, handled_at: data.handled_at } : row)))
  }

  return (
    <div>
      <h1>Inquiries</h1>
      <p className="measure">Both staff roles can read these messages and mark them handled.</p>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      {rows === null ? <p>Loading inquiries.</p> : null}
      {rows?.length === 0 ? <p>There are no inquiries.</p> : null}
      <ul className="admin-links">
        {rows?.map((row) => (
          <li key={row.id} className="inquiry">
            <p>
              <strong>{row.name}</strong>
              <span className="meta">
                {when(row.created_at)}
                {localeLabel(row.locale) ? ` · ${localeLabel(row.locale)}` : ''}
              </span>
            </p>
            <p>{row.email}</p>
            <p>{row.message}</p>
            {row.handled_at ? (
              <p>Handled {when(row.handled_at)}</p>
            ) : (
              <button
                type="button"
                className="button-quiet"
                disabled={busy === row.id}
                onClick={() => markHandled(row.id)}
              >
                Mark handled
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AuditPage() {
  const { profile } = useStaff()
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false
    getSupabase()
      .from('audit_log')
      .select('id, created_at, action, locale, summary')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(({ data, error: queryError }) => {
        if (ignore) return
        if (queryError) {
          setError('The history could not be loaded.')
          return
        }
        const visible = (data || []).filter(
          (row) => profile.role === 'super_admin' || row.action !== 'role_change',
        )
        setRows(visible)
      })
    return () => {
      ignore = true
    }
  }, [profile.role])

  return (
    <div>
      <h1>History</h1>
      <p className="measure">
        {profile.role === 'super_admin'
          ? 'This list includes content changes and role changes.'
          : 'Role changes are recorded and are visible to the super admin.'}
      </p>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      {rows === null ? <p>Loading history.</p> : null}
      {rows?.length === 0 ? <p>There is no history yet.</p> : null}
      <ul className="admin-links">
        {rows?.map((row) => (
          <li key={row.id}>
            <p>
              <strong>{ACTIONS[row.action] || row.action}</strong>
              <span className="meta">
                {when(row.created_at)}
                {row.locale ? ` · ${localeLabel(row.locale)}` : ''}
              </span>
            </p>
            {row.summary ? <p>{row.summary}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AccountPage() {
  const staff = useStaff()
  const [setup, setSetup] = useState(null)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const email = staff.session?.user?.email || ''

  async function startEnroll() {
    setError('')
    setPending(true)
    const supabase = getSupabase()
    const listed = await supabase.auth.mfa.listFactors()
    if (listed.error) {
      setPending(false)
      setError('The authenticator could not be started.')
      return
    }
    const unverified = (listed.data.all || []).filter((factor) => factor.status !== 'verified')
    for (const factor of unverified) {
      await supabase.auth.mfa.unenroll({ factorId: factor.id })
    }
    const enrolled = await supabase.auth.mfa.enroll({
      factorType: 'totp',
      friendlyName: 'Authenticator',
    })
    setPending(false)
    if (enrolled.error) {
      setError('The authenticator could not be started. It has to be enabled in the Supabase Auth settings.')
      return
    }
    setSetup({
      id: enrolled.data.id,
      qr: enrolled.data.totp.qr_code,
      secret: enrolled.data.totp.secret,
    })
  }

  async function confirmEnroll(event) {
    event.preventDefault()
    setError('')
    setPending(true)
    const supabase = getSupabase()
    const challenge = await supabase.auth.mfa.challenge({ factorId: setup.id })
    if (challenge.error) {
      setPending(false)
      setError('That code was not accepted.')
      return
    }
    const verified = await supabase.auth.mfa.verify({
      factorId: setup.id,
      challengeId: challenge.data.id,
      code: code.replace(/\s/g, ''),
    })
    setPending(false)
    if (verified.error) {
      setError('That code was not accepted.')
      return
    }
    setSetup(null)
    setCode('')
    await staff.reloadStaff()
  }

  return (
    <div className="measure">
      <h1>Account</h1>
      <p>
        {staff.profile.display_name}
        {email ? ` · ${email}` : ''}
      </p>
      <p>{roleLabel(staff.profile.role)}</p>
      {staff.needsEnroll ? (
        <p>Turn on an authenticator before opening the other staff pages. Both administrator accounts use one.</p>
      ) : (
        <p>An authenticator is on for this account.</p>
      )}
      <p>
        Recovery codes belong in the school ownership record, not only on one phone. This page does not show them.
      </p>
      <p>
        The screen signs out after about eight hours without activity. Signing out also revokes the
        refresh token. The token lifetime itself is set in the Supabase Auth dashboard.
      </p>
      {staff.factor ? null : setup ? (
        <form className="notice-form" onSubmit={confirmEnroll}>
          <img className="qr" src={setup.qr} alt="Authenticator QR code" />
          <p>
            Setup key
            <span className="meta">{setup.secret}</span>
          </p>
          <label htmlFor="enroll-code">
            Code
            <input
              id="enroll-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              required
            />
          </label>
          {error ? (
            <p className="field-error" role="alert">
              {error}
            </p>
          ) : null}
          <button className="button-primary" type="submit" disabled={pending}>
            Confirm authenticator
          </button>
        </form>
      ) : (
        <p>
          <button type="button" className="button-primary" onClick={startEnroll} disabled={pending}>
            Set up authenticator
          </button>
        </p>
      )}
      {error && !setup ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <p>
        <button type="button" className="button-quiet" onClick={() => staff.signOut()}>
          Sign out
        </button>
      </p>
    </div>
  )
}

export function RolesPage() {
  const staff = useStaff()
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [drafts, setDrafts] = useState({})
  const [busy, setBusy] = useState('')

  useEffect(() => {
    if (staff.profile.role !== 'super_admin') return undefined
    let ignore = false
    getSupabase()
      .from('profiles')
      .select('id, role, display_name')
      .order('display_name')
      .then(({ data, error: queryError }) => {
        if (ignore) return
        if (queryError) {
          setError('The staff list could not be loaded.')
          return
        }
        setRows(data || [])
        setDrafts(Object.fromEntries((data || []).map((row) => [row.id, row.role])))
      })
    return () => {
      ignore = true
    }
  }, [staff.profile.role])

  if (staff.profile.role !== 'super_admin') {
    return (
      <div className="measure">
        <h1>Roles</h1>
        <p>
          Role changes are limited to the super admin. Accounts are created in the Supabase
          dashboard, not on this site.
        </p>
      </div>
    )
  }

  async function saveRole(row) {
    const next = drafts[row.id]
    if (!next || next === row.role) return
    const admins = (rows || []).filter((item) => item.role === 'super_admin')
    if (row.id === staff.session.user.id && next !== 'super_admin' && admins.length < 2) {
      setError('This is the only super admin. Promote another account before changing this role.')
      return
    }
    setBusy(row.id)
    setError('')
    setNotice('')
    const { data, error: updateError } = await getSupabase()
      .from('profiles')
      .update({ role: next })
      .eq('id', row.id)
      .select('id, role, display_name')
      .maybeSingle()
    setBusy('')
    if (updateError || !data) {
      setError('This role was not changed.')
      return
    }
    setRows((current) => current.map((item) => (item.id === row.id ? data : item)))
    setNotice('The role was saved.')
    if (row.id === staff.session.user.id) await staff.reloadStaff()
  }

  return (
    <div>
      <h1>Roles</h1>
      <p className="measure">
        A new account is created in the Supabase dashboard and arrives as IT staff. This page can
        change that role. It cannot create an account, and there is no public registration.
      </p>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? <p>{notice}</p> : null}
      {rows === null ? <p>Loading staff.</p> : null}
      <ul className="admin-links">
        {rows?.map((row) => (
          <li key={row.id}>
            <p>
              <strong>{row.display_name}</strong>
              <span className="meta">{roleLabel(row.role)}</span>
            </p>
            <label htmlFor={`role-${row.id}`}>
              Role
              <select
                id={`role-${row.id}`}
                value={drafts[row.id] || row.role}
                onChange={(event) =>
                  setDrafts((current) => ({ ...current, [row.id]: event.target.value }))
                }
              >
                <option value="content_manager">IT staff</option>
                <option value="super_admin">Super admin</option>
              </select>
            </label>
            <button
              type="button"
              className="button-quiet"
              disabled={busy === row.id || (drafts[row.id] || row.role) === row.role}
              onClick={() => saveRole(row)}
            >
              Save role
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FactsPage() {
  const [rows, setRows] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    getSupabase()
      .from('facts')
      .select('id, value_text, sort_order, fact_translations(locale, label)')
      .order('sort_order')
      .then(({ data, error: loadError }) => {
        setRows(loadError ? [] : data || [])
        if (loadError) setError('The highlights could not be loaded.')
      })
  }, [])

  async function onSave(event, row) {
    event.preventDefault()
    setMessage('')
    setError('')
    const form = new FormData(event.currentTarget)
    const db = getSupabase()
    const updated = await db.from('facts').update({ value_text: String(form.get('value') || '').trim(), status: 'published' }).eq('id', row.id)
    if (updated.error) {
      setError('The highlight was not saved.')
      return
    }
    for (const locale of ['en', 'si', 'ta']) {
      const saved = await db.from('fact_translations').upsert({
        fact_id: row.id,
        locale,
        label: String(form.get(locale) || '').trim(),
      })
      if (saved.error) {
        setError('A language label was not saved.')
        return
      }
    }
    setMessage('Saved.')
  }

  function label(row, locale) {
    return (row.fact_translations || []).find((item) => item.locale === locale)?.label || ''
  }

  return (
    <div>
      <h1>Highlights</h1>
      <p className="measure">These numbers appear on the homepage. English is open first. Leave Sinhala or Tamil blank until that wording is ready.</p>
      <div className="lang-tabs" role="tablist" aria-label="Language">
        {[
          ['en', 'English'],
          ['si', 'Sinhala'],
          ['ta', 'Tamil'],
        ].map(([code, name]) => (
          <button key={code} type="button" role="tab" aria-selected={language === code} onClick={() => setLanguage(code)}>
            {name}
          </button>
        ))}
      </div>
      {error ? <p className="field-error">{error}</p> : null}
      {message ? <p role="status">{message}</p> : null}
      {rows === null ? <p>Loading.</p> : null}
      {(rows || []).map((row) => (
        <form className="notice-form" key={row.id} onSubmit={(event) => onSave(event, row)}>
          <div className="field-grid">
            <label>
              Number
              <input name="value" defaultValue={row.value_text} />
            </label>
          </div>
          <label hidden={language !== 'en'}>
            English label
            <input name="en" defaultValue={label(row, 'en')} />
          </label>
          <label hidden={language !== 'si'} lang="si">
            Sinhala label
            <input name="si" lang="si" defaultValue={label(row, 'si')} />
          </label>
          <label hidden={language !== 'ta'} lang="ta">
            Tamil label
            <input name="ta" lang="ta" defaultValue={label(row, 'ta')} />
          </label>
          <button className="button-primary" type="submit">
            Save highlight
          </button>
        </form>
      ))}
    </div>
  )
}

export function AdminMissing() {
  return (
    <div className="measure">
      <h1>This page is not available</h1>
      <p>
        <Link to="/admin">Overview</Link>
      </p>
    </div>
  )
}
