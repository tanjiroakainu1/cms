import { Link, Navigate } from 'react-router-dom'
import { useState } from 'react'
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  FolderOpen,
  GraduationCap,
  Megaphone,
  Menu,
  School,
  Shield,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { ROLE_HOME, ROLE_LABELS } from '../data/demoUsers'
import {
  DeveloperFooter,
  DeveloperSpotlight,
} from '../components/DeveloperCredit'
import type { UserRole } from '../types'

const FLOW_STEPS = [
  {
    step: '01',
    title: 'Register or sign in',
    body: 'Create an account for your role, or log in with seeded demo credentials.',
  },
  {
    step: '02',
    title: 'Land on your dashboard',
    body: 'Each role opens its own workspace with welcome stats and quick-access tools.',
  },
  {
    step: '03',
    title: 'Work inside your features',
    body: 'Use the sidebar or hamburger menu to open attendance, grades, materials, reports, and more.',
  },
  {
    step: '04',
    title: 'Stay in sync',
    body: 'Announcements, grades, deadlines, and messages flow across teachers, students, and parents.',
  },
]

const ROLES: {
  role: UserRole
  icon: typeof Shield
  summary: string
  flow: string
}[] = [
  {
    role: 'super-admin',
    icon: Shield,
    summary: 'Owns the system: users, roles, academic settings, classrooms, and reports.',
    flow: 'Login → Configure school → Manage classrooms → Generate reports',
  },
  {
    role: 'teacher',
    icon: GraduationCap,
    summary: 'Runs classes: materials, assignments, quizzes, attendance, grading, and classroom reports.',
    flow: 'Login → Create class → Assign work → Grade → Notify class',
  },
  {
    role: 'student',
    icon: UserRound,
    summary: 'Learns day to day: join classes, submit work, take quizzes, and track progress.',
    flow: 'Login → Join class → Study materials → Submit → View grades',
  },
  {
    role: 'parent',
    icon: Users,
    summary: 'Monitors a linked student: attendance, performance, deadlines, and teacher messages.',
    flow: 'Login → Review progress → Check deadlines → Message teachers',
  },
]

const MODULES = [
  { icon: School, title: 'Classroom management', body: 'Sections, subjects, enrollment, and capacity.' },
  { icon: ClipboardCheck, title: 'Attendance', body: 'Daily marking, late/absent tracking, and history.' },
  { icon: FileText, title: 'Assignments & quizzes', body: 'Create, submit, auto-score, and grade.' },
  { icon: FolderOpen, title: 'Learning materials', body: 'Share notes, slides, videos, and downloads.' },
  { icon: Megaphone, title: 'Announcements', body: 'School and classroom updates with reminders.' },
]

export function HomePage() {
  const { user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  if (user) return <Navigate to={ROLE_HOME[user.role]} replace />

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-dvh overflow-x-hidden bg-canvas text-ink">
      {/* Public header */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-ink no-underline sm:text-xl"
          >
            EduPortal
          </a>
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            <a
              href="#flow"
              className="rounded-xl px-3 py-2 text-sm font-medium text-slate no-underline hover:bg-mist hover:text-ink"
            >
              System flow
            </a>
            <a
              href="#roles"
              className="rounded-xl px-3 py-2 text-sm font-medium text-slate no-underline hover:bg-mist hover:text-ink"
            >
              Roles
            </a>
            <a
              href="#modules"
              className="rounded-xl px-3 py-2 text-sm font-medium text-slate no-underline hover:bg-mist hover:text-ink"
            >
              Modules
            </a>
            <a
              href="#developer"
              className="rounded-xl px-3 py-2 text-sm font-medium text-slate no-underline hover:bg-mist hover:text-ink"
            >
              Developer
            </a>
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <Link
              to="/login"
              className="rounded-xl border border-line px-3.5 py-2 text-sm font-semibold text-ink no-underline transition hover:bg-mist"
            >
              Login
            </Link>
            <Link
              to="/login?mode=register"
              className="hidden items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-semibold text-white no-underline shadow-sm shadow-accent/25 transition hover:bg-accent-dark sm:inline-flex"
            >
              Register
              <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-slate hover:bg-mist md:hidden"
              aria-expanded={menuOpen}
              aria-label="Open menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-line bg-surface px-4 py-3 md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-1">
              <a
                href="#flow"
                onClick={closeMenu}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink no-underline hover:bg-mist"
              >
                System flow
              </a>
              <a
                href="#roles"
                onClick={closeMenu}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink no-underline hover:bg-mist"
              >
                Roles
              </a>
              <a
                href="#modules"
                onClick={closeMenu}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink no-underline hover:bg-mist"
              >
                Modules
              </a>
              <a
                href="#developer"
                onClick={closeMenu}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink no-underline hover:bg-mist"
              >
                Developer
              </a>
              <Link
                to="/login?mode=register"
                onClick={closeMenu}
                className="mt-1 rounded-xl bg-accent px-3 py-2.5 text-center text-sm font-semibold text-white no-underline"
              >
                Register
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Hero — brand first, one composition */}
      <section
        id="top"
        className="relative isolate overflow-hidden"
      >
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 90% 70% at 15% 10%, rgba(12,110,114,0.35) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 90% 80%, rgba(15,40,70,0.45) 0%, transparent 50%), linear-gradient(165deg, #0a1524 0%, #0f1c2e 50%, #122033 100%)',
          }}
        />
        <div
          className="absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")',
          }}
        />

        <div className="mx-auto flex min-h-[78dvh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[85dvh]">
          <p className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            EduPortal
          </p>
          <h1 className="mt-4 max-w-2xl text-xl font-medium leading-snug text-white/90 sm:text-2xl lg:text-[1.7rem]">
            One school system for admins, teachers, students, and parents.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
            Understand the flow below, then register your role or jump straight into a demo dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/login?mode=register"
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white no-underline shadow-lg shadow-black/20 transition hover:bg-accent-dark"
            >
              Get started
              <ArrowRight size={16} />
            </Link>
            <a
              href="#flow"
              className="inline-flex min-h-12 items-center rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white no-underline backdrop-blur-sm transition hover:bg-white/10"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* Flow */}
      <section id="flow" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
          System flow
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          From guest to role workspace
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
          Non-users land here first. Authentication routes you into the correct dashboard for your role.
        </p>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW_STEPS.map((item, i) => (
            <li key={item.step} className="relative">
              {i < FLOW_STEPS.length - 1 && (
                <span
                  className="absolute top-5 left-[calc(100%-0.25rem)] hidden h-px w-[calc(100%-1.5rem)] bg-line lg:block"
                  aria-hidden
                />
              )}
              <p className="font-display text-3xl font-semibold text-accent/35">{item.step}</p>
              <h3 className="mt-2 text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Roles */}
      <section id="roles" className="border-y border-line/70 bg-surface/70 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
            Four roles
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Who uses EduPortal
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
            Each role has a dedicated sidebar, dashboard, and feature set — but everyone starts from the same secure login.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {ROLES.map(({ role, icon: Icon, summary, flow }) => (
              <article
                key={role}
                className="rounded-2xl border border-line bg-surface p-5 shadow-sm shadow-ink/[0.03] sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-dark">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-ink">
                      {ROLE_LABELS[role]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">
                      {summary}
                    </p>
                    <p className="mt-3 text-xs font-medium tracking-wide text-accent-dark uppercase">
                      Typical flow
                    </p>
                    <p className="mt-1 text-sm text-ink/80">{flow}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
          Inside the system
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Shared school modules
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
          Role permissions decide what you can do — the modules below power daily campus operations.
        </p>

        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-3">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-accent-dark">
                <Icon size={18} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <DeveloperSpotlight />

      {/* Closing CTA */}
      <section className="border-t border-line/70 bg-ink px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to enter EduPortal?
          </p>
          <p className="mt-2 max-w-xl text-sm text-white/65 sm:text-base">
            Login with a demo role, or register a new account. Your dashboard opens with a hamburger menu and sidebar on every device.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex min-h-12 items-center rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white no-underline transition hover:bg-accent-dark"
            >
              Go to Login
            </Link>
            <Link
              to="/login?mode=register"
              className="inline-flex min-h-12 items-center rounded-2xl border border-white/20 px-5 py-3 text-sm font-semibold text-white no-underline transition hover:bg-white/10"
            >
              Create an account
            </Link>
          </div>
        </div>
      </section>

      <DeveloperFooter context="School management for four roles" />
    </div>
  )
}
