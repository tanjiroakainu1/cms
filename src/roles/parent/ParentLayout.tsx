import type { NavItem } from '../../types'
import { RoleLayout } from '../../components/RoleLayout'

export const PARENT_NAV: NavItem[] = [
  { label: 'Dashboard', path: '/parent' },
  { label: 'Attendance', path: '/parent/attendance' },
  { label: 'Performance', path: '/parent/performance' },
  { label: 'Deadlines', path: '/parent/deadlines' },
  { label: 'Announcements', path: '/parent/announcements' },
  { label: 'Schedule', path: '/parent/schedule' },
  { label: 'Messages', path: '/parent/communication' },
  { label: 'Reports', path: '/parent/reports' },
]

export function ParentLayout() {
  return (
    <RoleLayout
      title="Parent"
      basePath="/parent"
      navItems={PARENT_NAV}
    />
  )
}
