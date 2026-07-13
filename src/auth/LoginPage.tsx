import { useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Eye,
  EyeOff,
  GraduationCap,
  Shield,
  UserRound,
  Users,
} from 'lucide-react'
import { useAuth } from './AuthContext'
import { ROLE_HOME, ROLE_LABELS, ROLE_QUICK_ACCESS } from '../data/demoUsers'
import { DEVELOPER_LINE, DEVELOPER_NAME } from '../data/brand'
import { DeveloperChip } from '../components/DeveloperCredit'
import type { UserRole } from '../types'

type Mode = 'login' | 'register'

const ROLE_ICONS: Record<UserRole, typeof Shield> = {
  'super-admin': Shield,
  teacher: GraduationCap,
  student: UserRound,
  parent: Users,
}

export function LoginPage() {
  const { user, login, register, quickLogin, homeFor } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [mode, setMode] = useState<Mode>(
    searchParams.get('mode') === 'register' ? 'register' : 'login',
  )

  useEffect(() => {
    if (searchParams.get('mode') === 'register') setMode('register')
    if (searchParams.get('mode') === 'login') setMode('login')
  }, [searchParams])
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState<UserRole>('student')
  const [linkedStudent, setLinkedStudent] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  if (user) return <Navigate to={ROLE_HOME[user.role]} replace />

  const fillQuick = (q: (typeof ROLE_QUICK_ACCESS)[number]) => {
    setMode('login')
    setEmail(q.email)
    setPassword(q.password)
    setError('')
    setInfo(`Filled ${ROLE_LABELS[q.role]} credentials for ${q.name}.`)
  }

  const enterAsRole = (q: (typeof ROLE_QUICK_ACCESS)[number]) => {
    const result = quickLogin(q.email, q.password)
    if (!result.ok || !result.user) {
      setError(result.message)
      return
    }
    navigate(homeFor(result.user.role))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setInfo('')

    if (mode === 'login') {
      const result = login(email, password)
      if (!result.ok || !result.user) {
        setError(result.message)
        return
      }
      navigate(homeFor(result.user.role))
      return
    }

    const result = register({
      name,
      email,
      password,
      role,
      linkedStudent: role === 'parent' ? linkedStudent : undefined,
    })
    if (!result.ok || !result.user) {
      setError(result.message)
      return
    }
    navigate(homeFor(result.user.role))
  }

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-ink">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 90% 60% at 10% 0%, rgba(13,115,119,0.55) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 100% 100%, rgba(26,58,92,0.65) 0%, transparent 50%), linear-gradient(165deg, #0a1524 0%, #0f1c2e 45%, #122033 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <div className="relative mx-auto grid min-h-dvh max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-12">
        <div className="order-2 lg:order-1">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/60 no-underline transition hover:text-white"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>
          <p className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            EduPortal
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <DeveloperChip light />
            <span className="text-xs text-white/50">{DEVELOPER_LINE}</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Sign in with your account, register a new role, or use quick access
            buttons to enter any dashboard with inserted demo data — engineered
            by {DEVELOPER_NAME}.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/45">
              Quick access — all roles
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ROLE_QUICK_ACCESS.map((q) => {
                const Icon = ROLE_ICONS[q.role]
                return (
                  <div
                    key={q.role}
                    className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-sm transition hover:border-accent/60 hover:bg-white/[0.1]"
                  >
                    <div className="mb-2.5 flex items-start gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/25 text-accent-soft">
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {ROLE_LABELS[q.role]}
                        </p>
                        <p className="truncate text-xs text-white/55">
                          {q.name} · {q.blurb}
                        </p>
                      </div>
                    </div>
                    <p className="mb-2.5 break-all rounded-lg bg-black/25 px-2.5 py-1.5 font-mono text-[11px] leading-relaxed text-white/65">
                      {q.email}
                      <br />
                      {q.password}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => fillQuick(q)}
                        className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/10"
                      >
                        Fill form
                      </button>
                      <button
                        type="button"
                        onClick={() => enterAsRole(q)}
                        className="min-w-0 flex-1 rounded-lg bg-accent px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-accent-dark"
                      >
                        Enter dashboard
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="order-1 w-full lg:order-2">
          <div className="rounded-3xl border border-white/12 bg-white/[0.08] p-1 shadow-2xl shadow-black/30 backdrop-blur-md">
            <div className="rounded-[1.35rem] bg-surface p-5 sm:p-7">
              <div className="mb-5 flex rounded-xl bg-mist p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login')
                    setError('')
                    setInfo('')
                  }}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition ${
                    mode === 'login'
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-slate hover:text-ink'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register')
                    setError('')
                    setInfo('')
                  }}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition ${
                    mode === 'register'
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-slate hover:text-ink'
                  }`}
                >
                  Register
                </button>
              </div>

              <h1 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </h1>
              <p className="mt-1 text-sm text-slate">
                {mode === 'login'
                  ? 'Use your credentials or a quick-access role button.'
                  : 'Register as Super Admin, Teacher, Student, or Parent.'}
              </p>

              <form onSubmit={onSubmit} className="mt-5 space-y-3.5">
                {mode === 'register' && (
                  <>
                    <label className="block text-sm">
                      <span className="mb-1.5 block font-medium text-ink">
                        Full name
                      </span>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                    </label>
                    <label className="block text-sm">
                      <span className="mb-1.5 block font-medium text-ink">
                        Role
                      </span>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as UserRole)}
                      >
                        {(Object.keys(ROLE_LABELS) as UserRole[]).map((r) => (
                          <option key={r} value={r}>
                            {ROLE_LABELS[r]}
                          </option>
                        ))}
                      </select>
                    </label>
                    {role === 'parent' && (
                      <label className="block text-sm">
                        <span className="mb-1.5 block font-medium text-ink">
                          Linked student name
                        </span>
                        <input
                          required
                          value={linkedStudent}
                          onChange={(e) => setLinkedStudent(e.target.value)}
                          placeholder="e.g. Casey Morgan"
                        />
                      </label>
                    )}
                  </>
                )}

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Email</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@eduportal.local"
                    autoComplete="email"
                  />
                </label>

                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-ink">
                    Password
                  </span>
                  <div className="relative">
                    <input
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pr-11"
                      placeholder="••••••••"
                      autoComplete={
                        mode === 'login' ? 'current-password' : 'new-password'
                      }
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-slate hover:text-ink"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </label>

                {error && (
                  <p className="rounded-xl bg-orange-50 px-3 py-2 text-sm text-warn">
                    {error}
                  </p>
                )}
                {info && !error && (
                  <p className="rounded-xl bg-accent-soft px-3 py-2 text-sm text-accent-dark">
                    {info}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-[0.99]"
                >
                  {mode === 'login' ? 'Sign in' : 'Create account & enter'}
                </button>
              </form>

              <p className="mt-4 text-center text-xs text-slate">
                {mode === 'login' ? (
                  <>
                    No account?{' '}
                    <button
                      type="button"
                      className="font-semibold text-accent hover:underline"
                      onClick={() => setMode('register')}
                    >
                      Register
                    </button>
                  </>
                ) : (
                  <>
                    Already registered?{' '}
                    <button
                      type="button"
                      className="font-semibold text-accent hover:underline"
                      onClick={() => setMode('login')}
                    >
                      Login
                    </button>
                  </>
                )}
                <span className="mx-2 text-line">·</span>
                <Link to="/" className="font-semibold text-accent no-underline hover:underline">
                  Home
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
