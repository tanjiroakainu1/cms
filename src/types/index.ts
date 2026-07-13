export type UserRole = 'super-admin' | 'teacher' | 'student' | 'parent'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatarInitials: string
  linkedStudent?: string
}

export interface StoredAccount extends User {
  password: string
}

export interface NavItem {
  label: string
  path: string
  description?: string
}

export interface StatItem {
  label: string
  value: string | number
  hint?: string
}

export interface ActivityItem {
  id: string
  title: string
  time: string
  type: 'info' | 'success' | 'warning'
}

export interface RoleQuickAccess {
  role: UserRole
  email: string
  password: string
  name: string
  blurb: string
}
