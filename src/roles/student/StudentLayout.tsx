import type { NavItem } from '../../types'
import { RoleLayout } from '../../components/RoleLayout'

export const STUDENT_NAV: NavItem[] = [
  { label: 'Dashboard', path: '/student' },
  { label: 'Classes', path: '/student/classes' },
  { label: 'Schedule', path: '/student/schedule' },
  { label: 'Materials', path: '/student/materials' },
  { label: 'Assignments', path: '/student/assignments' },
  { label: 'Quizzes', path: '/student/quizzes' },
  { label: 'Grades', path: '/student/grades' },
  { label: 'Attendance', path: '/student/attendance' },
  { label: 'Announcements', path: '/student/announcements' },
]

export function StudentLayout() {
  return (
    <RoleLayout title="Student" basePath="/student" navItems={STUDENT_NAV} />
  )
}
