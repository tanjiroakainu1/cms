import type { RoleQuickAccess, StoredAccount, UserRole } from '../types'

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

/** Seeded accounts inserted into the system for every role */
export const SEED_ACCOUNTS: StoredAccount[] = [
  {
    id: 'sa-1',
    name: 'Alex Rivera',
    email: 'admin@eduportal.local',
    password: 'admin123',
    role: 'super-admin',
    avatarInitials: 'AR',
  },
  {
    id: 'sa-2',
    name: 'Morgan Blake',
    email: 'sysadmin@eduportal.local',
    password: 'admin123',
    role: 'super-admin',
    avatarInitials: 'MB',
  },
  {
    id: 't-1',
    name: 'Jordan Lee',
    email: 'teacher@eduportal.local',
    password: 'teach123',
    role: 'teacher',
    avatarInitials: 'JL',
  },
  {
    id: 't-2',
    name: 'Riley Chen',
    email: 'riley@eduportal.local',
    password: 'teach123',
    role: 'teacher',
    avatarInitials: 'RC',
  },
  {
    id: 's-1',
    name: 'Casey Morgan',
    email: 'student@eduportal.local',
    password: 'stud123',
    role: 'student',
    avatarInitials: 'CM',
  },
  {
    id: 's-2',
    name: 'Taylor Brooks',
    email: 'taylor@eduportal.local',
    password: 'stud123',
    role: 'student',
    avatarInitials: 'TB',
  },
  {
    id: 'p-1',
    name: 'Sam Morgan',
    email: 'parent@eduportal.local',
    password: 'parent123',
    role: 'parent',
    avatarInitials: 'SM',
    linkedStudent: 'Casey Morgan',
  },
  {
    id: 'p-2',
    name: 'Pat Brooks',
    email: 'pat@eduportal.local',
    password: 'parent123',
    role: 'parent',
    avatarInitials: 'PB',
    linkedStudent: 'Taylor Brooks',
  },
]

/** One-click demo credentials shown on the login screen */
export const ROLE_QUICK_ACCESS: RoleQuickAccess[] = [
  {
    role: 'super-admin',
    email: 'admin@eduportal.local',
    password: 'admin123',
    name: 'Alex Rivera',
    blurb: 'Full system access',
  },
  {
    role: 'teacher',
    email: 'teacher@eduportal.local',
    password: 'teach123',
    name: 'Jordan Lee',
    blurb: 'Classes & grading',
  },
  {
    role: 'student',
    email: 'student@eduportal.local',
    password: 'stud123',
    name: 'Casey Morgan',
    blurb: 'Learn & submit',
  },
  {
    role: 'parent',
    email: 'parent@eduportal.local',
    password: 'parent123',
    name: 'Sam Morgan',
    blurb: 'Monitor progress',
  },
]

export const ROLE_LABELS: Record<UserRole, string> = {
  'super-admin': 'Super Admin',
  teacher: 'Teacher / Instructor',
  student: 'Student',
  parent: 'Parent / Guardian',
}

export const ROLE_HOME: Record<UserRole, string> = {
  'super-admin': '/super-admin',
  teacher: '/teacher',
  student: '/student',
  parent: '/parent',
}

export { initials }
