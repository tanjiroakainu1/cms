import type { NavItem } from '../../types'
import { RoleLayout } from '../../components/RoleLayout'

export const SUPER_ADMIN_NAV: NavItem[] = [
  { label: 'Dashboard', path: '/super-admin' },
  { label: 'Users', path: '/super-admin/users' },
  { label: 'Roles', path: '/super-admin/roles' },
  { label: 'Academic', path: '/super-admin/academic' },
  { label: 'School Year', path: '/super-admin/school-year' },
  { label: 'Classrooms', path: '/super-admin/classrooms' },
  { label: 'Records', path: '/super-admin/records' },
  { label: 'Reports', path: '/super-admin/reports' },
]

export function SuperAdminLayout() {
  return (
    <RoleLayout
      title="Super Admin"
      basePath="/super-admin"
      navItems={SUPER_ADMIN_NAV}
    />
  )
}
