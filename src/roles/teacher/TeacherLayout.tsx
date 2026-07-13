import type { NavItem } from '../../types'
import { RoleLayout } from '../../components/RoleLayout'

export const TEACHER_NAV: NavItem[] = [
  { label: 'Dashboard', path: '/teacher' },
  { label: 'Classes', path: '/teacher/classes' },
  { label: 'Materials', path: '/teacher/materials' },
  { label: 'Assignments', path: '/teacher/assignments' },
  { label: 'Attendance', path: '/teacher/attendance' },
  { label: 'Grading', path: '/teacher/grading' },
  { label: 'Announce', path: '/teacher/announcements' },
  { label: 'Performance', path: '/teacher/performance' },
  { label: 'Reports', path: '/teacher/reports' },
]

export function TeacherLayout() {
  return (
    <RoleLayout title="Teacher" basePath="/teacher" navItems={TEACHER_NAV} />
  )
}
