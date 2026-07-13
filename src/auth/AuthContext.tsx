import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { initials, ROLE_HOME, ROLE_LABELS, SEED_ACCOUNTS } from '../data/demoUsers'
import type { StoredAccount, User, UserRole } from '../types'

interface AuthResult {
  ok: boolean
  message: string
  user?: User
}

interface AuthContextValue {
  user: User | null
  accounts: StoredAccount[]
  login: (email: string, password: string) => AuthResult
  register: (input: {
    name: string
    email: string
    password: string
    role: UserRole
    linkedStudent?: string
  }) => AuthResult
  createAccount: (input: {
    name: string
    email: string
    password: string
    role: UserRole
    linkedStudent?: string
  }) => AuthResult
  updateAccount: (
    id: string,
    input: {
      name: string
      email: string
      password?: string
      role: UserRole
      linkedStudent?: string
    },
  ) => AuthResult
  deleteAccount: (id: string) => AuthResult
  quickLogin: (email: string, password: string) => AuthResult
  logout: () => void
  homeFor: (role: UserRole) => string
}

const AuthContext = createContext<AuthContextValue | null>(null)

const SESSION_KEY = 'eduportal-session'
const ACCOUNTS_KEY = 'eduportal-accounts'

function stripPassword(account: StoredAccount): User {
  const { password: _pw, ...user } = account
  void _pw
  return user
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    if (!raw) {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(SEED_ACCOUNTS))
      return [...SEED_ACCOUNTS]
    }
    const parsed = JSON.parse(raw) as StoredAccount[]
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(SEED_ACCOUNTS))
      return [...SEED_ACCOUNTS]
    }
    // Merge any missing seed accounts so demos always work
    const emails = new Set(parsed.map((a) => a.email.toLowerCase()))
    const merged = [...parsed]
    for (const seed of SEED_ACCOUNTS) {
      if (!emails.has(seed.email.toLowerCase())) merged.push(seed)
    }
    if (merged.length !== parsed.length) {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(merged))
    }
    return merged
  } catch {
    return [...SEED_ACCOUNTS]
  }
}

function loadSession(accounts: StoredAccount[]): User | null {
  try {
    const email = localStorage.getItem(SESSION_KEY)
    if (!email) return null
    const found = accounts.find(
      (a) => a.email.toLowerCase() === email.toLowerCase(),
    )
    return found ? stripPassword(found) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<StoredAccount[]>(() => loadAccounts())
  const [user, setUser] = useState<User | null>(() =>
    loadSession(loadAccounts()),
  )

  const persistAccounts = useCallback((next: StoredAccount[]) => {
    setAccounts(next)
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(next))
  }, [])

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const found = accounts.find(
        (a) =>
          a.email.toLowerCase() === email.trim().toLowerCase() &&
          a.password === password,
      )
      if (!found) {
        return { ok: false, message: 'Invalid email or password.' }
      }
      const sessionUser = stripPassword(found)
      localStorage.setItem(SESSION_KEY, found.email)
      setUser(sessionUser)
      return {
        ok: true,
        message: `Welcome back, ${found.name}.`,
        user: sessionUser,
      }
    },
    [accounts],
  )

  const quickLogin = useCallback(
    (email: string, password: string) => login(email, password),
    [login],
  )

  const buildAccount = useCallback(
    (input: {
      name: string
      email: string
      password: string
      role: UserRole
      linkedStudent?: string
    }): AuthResult & { account?: StoredAccount } => {
      const name = input.name.trim()
      const email = input.email.trim().toLowerCase()
      const password = input.password

      if (!name || !email || !password) {
        return { ok: false, message: 'Please fill in all required fields.' }
      }
      if (password.length < 6) {
        return { ok: false, message: 'Password must be at least 6 characters.' }
      }
      if (accounts.some((a) => a.email.toLowerCase() === email)) {
        return { ok: false, message: 'An account with this email already exists.' }
      }
      if (input.role === 'parent' && !input.linkedStudent?.trim()) {
        return {
          ok: false,
          message: 'Parents must link a student name.',
        }
      }

      const account: StoredAccount = {
        id: `u-${Date.now()}`,
        name,
        email,
        password,
        role: input.role,
        avatarInitials: initials(name),
        linkedStudent:
          input.role === 'parent' ? input.linkedStudent?.trim() : undefined,
      }

      return {
        ok: true,
        message: `Account created for ${account.name}.`,
        account,
        user: stripPassword(account),
      }
    },
    [accounts],
  )

  const register = useCallback(
    (input: {
      name: string
      email: string
      password: string
      role: UserRole
      linkedStudent?: string
    }): AuthResult => {
      const result = buildAccount(input)
      if (!result.ok || !result.account) return result
      persistAccounts([...accounts, result.account])
      localStorage.setItem(SESSION_KEY, result.account.email)
      setUser(stripPassword(result.account))
      return {
        ok: true,
        message: `Account created. Welcome, ${result.account.name}.`,
        user: stripPassword(result.account),
      }
    },
    [accounts, buildAccount, persistAccounts],
  )

  const createAccount = useCallback(
    (input: {
      name: string
      email: string
      password: string
      role: UserRole
      linkedStudent?: string
    }): AuthResult => {
      const result = buildAccount(input)
      if (!result.ok || !result.account) return result
      persistAccounts([...accounts, result.account])
      return {
        ok: true,
        message: `Registered ${result.account.name} (${ROLE_LABELS[result.account.role]}). Login ready.`,
        user: stripPassword(result.account),
      }
    },
    [accounts, buildAccount, persistAccounts],
  )

  const updateAccount = useCallback(
    (
      id: string,
      input: {
        name: string
        email: string
        password?: string
        role: UserRole
        linkedStudent?: string
      },
    ): AuthResult => {
      const existing = accounts.find((a) => a.id === id)
      if (!existing) return { ok: false, message: 'Account not found.' }

      const name = input.name.trim()
      const email = input.email.trim().toLowerCase()
      if (!name || !email) {
        return { ok: false, message: 'Name and email are required.' }
      }
      if (
        accounts.some(
          (a) => a.id !== id && a.email.toLowerCase() === email,
        )
      ) {
        return { ok: false, message: 'Another account already uses that email.' }
      }
      if (input.password && input.password.length < 6) {
        return { ok: false, message: 'Password must be at least 6 characters.' }
      }
      if (input.role === 'parent' && !input.linkedStudent?.trim()) {
        return { ok: false, message: 'Parents must link a student name.' }
      }

      const next: StoredAccount = {
        ...existing,
        name,
        email,
        role: input.role,
        avatarInitials: initials(name),
        password: input.password?.trim() ? input.password : existing.password,
        linkedStudent:
          input.role === 'parent' ? input.linkedStudent?.trim() : undefined,
      }

      const updated = accounts.map((a) => (a.id === id ? next : a))
      persistAccounts(updated)

      if (user?.id === id) {
        const sessionUser = stripPassword(next)
        localStorage.setItem(SESSION_KEY, next.email)
        setUser(sessionUser)
      }

      return {
        ok: true,
        message: `Updated ${next.name} (saved).`,
        user: stripPassword(next),
      }
    },
    [accounts, persistAccounts, user?.id],
  )

  const deleteAccount = useCallback(
    (id: string): AuthResult => {
      const existing = accounts.find((a) => a.id === id)
      if (!existing) return { ok: false, message: 'Account not found.' }
      if (user?.id === id) {
        return { ok: false, message: 'You cannot delete your own signed-in account.' }
      }
      persistAccounts(accounts.filter((a) => a.id !== id))
      return {
        ok: true,
        message: `Deleted ${existing.name}.`,
      }
    },
    [accounts, persistAccounts, user?.id],
  )

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const homeFor = useCallback((role: UserRole) => ROLE_HOME[role], [])

  const value = useMemo(
    () => ({
      user,
      accounts,
      login,
      register,
      createAccount,
      updateAccount,
      deleteAccount,
      quickLogin,
      logout,
      homeFor,
    }),
    [
      user,
      accounts,
      login,
      register,
      createAccount,
      updateAccount,
      deleteAccount,
      quickLogin,
      logout,
      homeFor,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
