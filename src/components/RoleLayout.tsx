import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Calendar,
  ClipboardCheck,
  ClipboardList,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  School,
  Settings2,
  Shield,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useState, type ComponentType } from 'react'
import { useAuth } from '../auth/AuthContext'
import { ROLE_LABELS } from '../data/demoUsers'
import { DeveloperFooter } from './DeveloperCredit'
import type { NavItem } from '../types'

interface RoleLayoutProps {
  title: string
  basePath: string
  navItems: NavItem[]
}

type IconComp = ComponentType<{ size?: number; className?: string }>

function navIcon(label: string, path: string): IconComp {
  const key = `${label} ${path}`.toLowerCase()
  if (key.includes('dashboard')) return LayoutDashboard
  if (key.includes('user')) return Users
  if (key.includes('role')) return Shield
  if (key.includes('academic') || key.includes('setting')) return Settings2
  if (key.includes('school year') || key.includes('schedule')) return Calendar
  if (key.includes('classroom') || (key.includes('class') && !key.includes('assignment')))
    return School
  if (key.includes('record') || key.includes('attendance')) return ClipboardCheck
  if (key.includes('report') || key.includes('performance') || key.includes('grade'))
    return BarChart3
  if (key.includes('material')) return FolderOpen
  if (key.includes('assignment') || key.includes('deadline')) return ClipboardList
  if (key.includes('grading') || key.includes('quiz')) return FileText
  if (key.includes('announce')) return Megaphone
  if (key.includes('message') || key.includes('communication')) return MessageSquare
  if (key.includes('student') || key.includes('teacher')) return GraduationCap
  return LayoutDashboard
}

const SIDEBAR_PREF_KEY = 'eduportal-sidebar-collapsed'

export function RoleLayout({ title, basePath, navItems }: RoleLayoutProps) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopCollapsed, setDesktopCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_PREF_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_PREF_KEY, desktopCollapsed ? '1' : '0')
    } catch {
      /* ignore */
    }
  }, [desktopCollapsed])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium no-underline transition-all',
      isActive
        ? 'bg-accent text-white shadow-sm shadow-accent/25'
        : 'text-slate hover:bg-mist hover:text-ink',
    ].join(' ')

  const NavLinks = ({ compact = false }: { compact?: boolean }) => (
    <nav className="flex flex-col gap-1 p-3" aria-label={`${title} navigation`}>
      {navItems.map((item) => {
        const Icon = navIcon(item.label, item.path)
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === basePath}
            onClick={() => setMobileOpen(false)}
            title={item.label}
            className={linkClass}
          >
            <Icon size={18} className="shrink-0 opacity-90" />
            {!compact && <span className="truncate">{item.label}</span>}
          </NavLink>
        )
      })}
    </nav>
  )

  const SidebarChrome = ({
    compact,
    showClose,
  }: {
    compact?: boolean
    showClose?: boolean
  }) => (
    <div className="flex h-full flex-col">
      <div
        className={`flex items-center gap-2 border-b border-line/70 px-3 py-3 ${
          compact ? 'justify-center' : 'justify-between'
        }`}
      >
        {!compact && (
          <div className="min-w-0">
            <p className="truncate font-display text-base font-semibold text-ink">
              EduPortal
            </p>
            <p className="truncate text-[11px] font-semibold tracking-wide text-slate uppercase">
              {title}
            </p>
          </div>
        )}
        <div className="flex items-center gap-1">
          {showClose && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-slate hover:bg-mist lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          )}
          <button
            type="button"
            onClick={() => setDesktopCollapsed((c) => !c)}
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-line text-slate transition hover:bg-mist lg:inline-flex"
            aria-label={desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {desktopCollapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </div>
      </div>

      <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto">
        <NavLinks compact={compact} />
      </div>

      {user && !compact && (
        <div className="border-t border-line/70 p-3">
          <div className="rounded-2xl bg-mist/80 px-3 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                {user.avatarInitials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {user.name}
                </p>
                <p className="truncate text-[11px] text-slate">
                  {ROLE_LABELS[user.role]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <div className="flex min-h-dvh">
      {/* Desktop sidebar */}
      <aside
        className={`sticky top-0 hidden h-dvh shrink-0 border-r border-line/70 bg-surface/95 shadow-sm shadow-ink/[0.03] backdrop-blur-xl transition-[width] duration-200 lg:flex lg:flex-col ${
          desktopCollapsed ? 'w-[4.5rem]' : 'w-64'
        }`}
      >
        <SidebarChrome compact={desktopCollapsed} />
      </aside>

      {/* Mobile overlay sidebar */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-ink/45 transition-opacity duration-200 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Close menu overlay"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 left-0 flex h-full w-[min(18.5rem,88vw)] flex-col bg-surface shadow-2xl transition-transform duration-200 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <SidebarChrome showClose />
        </aside>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-line/70 bg-surface/90 shadow-sm shadow-ink/[0.04] backdrop-blur-xl">
          <div className="flex items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
            {/* Hamburger — mobile / tablet */}
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-slate transition hover:bg-mist lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="role-sidebar"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            {/* Sidebar toggle — desktop */}
            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-line text-slate transition hover:bg-mist lg:inline-flex"
              onClick={() => setDesktopCollapsed((c) => !c)}
              aria-label={desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {desktopCollapsed ? (
                <PanelLeftOpen size={18} />
              ) : (
                <PanelLeftClose size={18} />
              )}
            </button>

            <Link to={basePath} className="min-w-0 no-underline">
              <span className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                EduPortal
              </span>
              <span className="ml-1.5 hidden rounded-full bg-mist px-2 py-0.5 font-sans text-[11px] font-semibold text-slate sm:inline">
                {title}
              </span>
            </Link>

            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              {user && (
                <div className="flex max-w-[42vw] items-center gap-2 rounded-2xl border border-line/70 bg-mist/50 py-1 pr-2.5 pl-1 sm:max-w-none sm:pr-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white ring-2 ring-white sm:h-9 sm:w-9 sm:text-xs">
                    {user.avatarInitials}
                  </div>
                  <div className="hidden min-w-0 leading-tight md:block">
                    <p className="truncate text-sm font-semibold text-ink">
                      {user.name}
                    </p>
                    <p className="truncate text-[11px] text-slate">
                      {ROLE_LABELS[user.role]}
                    </p>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-line bg-surface px-2.5 py-2 text-sm font-medium text-slate transition hover:bg-mist hover:text-ink"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-4 sm:px-5 sm:py-6 lg:px-6 lg:py-7">
          <Outlet />
        </main>

        <footer className="mt-auto">
          <DeveloperFooter context={`${title} workspace`} />
        </footer>
      </div>
    </div>
  )
}
