import type { UserRole } from '../types'
import { SAMPLE_TEACHER_ATTACHMENT } from '../lib/files'

export type AttendanceStatus = 'Present' | 'Late' | 'Absent'

export interface TeacherClass {
  id: string
  title: string
  section: string
  schedule: string
  students: number
}

export interface Material {
  id: string
  title: string
  klass: string
  type: string
  uploaded: string
  fileName?: string
  fileData?: string
  fileMime?: string
}

export interface AssignmentItem {
  id: string
  title: string
  kind: string
  klass: string
  deadline: string
  status: string
  teacherFileName?: string
  teacherFileData?: string
  teacherFileMime?: string
}

export interface AttendanceRow {
  id: string
  name: string
  status: AttendanceStatus
}

export interface GradeRow {
  id: string
  student: string
  work: string
  score: string
  assignmentId?: string
  fileName?: string
  fileData?: string
  fileMime?: string
  klass?: string
  kind?: string
  published?: boolean
  publishedAt?: string
}

export interface PortalNotification {
  id: string
  title: string
  time: string
  type: 'info' | 'success' | 'warning'
  /** Target student display name; parents of this student also see it */
  studentName: string
  gradeId?: string
}

export interface AnnouncementPost {
  id: string
  title: string
  audience: string
  body: string
  time: string
}

export interface StudentEnrollment {
  id: string
  title: string
  teacher: string
  section: string
}

export interface StudentAssignment {
  id: string
  title: string
  klass: string
  deadline: string
  status: 'Not submitted' | 'Submitted'
  file?: string
  fileName?: string
  fileData?: string
  fileMime?: string
  teacherFileName?: string
  teacherFileData?: string
  teacherFileMime?: string
}

export interface ParentMessage {
  id: string
  from: string
  to: string
  body: string
  time: string
}

export interface AcademicSettingsData {
  gradingScale: string
  latePolicy: string
  passMark: string
}

export interface RoleRow {
  name: string
  access: string
  status: string
}

export interface SchoolTerm {
  id: string
  year: string
  semester: string
  status: string
}

export interface Classroom {
  id: string
  name: string
  section: string
  subject: string
  capacity: string
}

export interface QuizProgress {
  answers: (number | null)[]
  score: number | null
  started: boolean
}

export interface AppDataState {
  userStatus: Record<string, string>
  roles: RoleRow[]
  academic: AcademicSettingsData
  terms: SchoolTerm[]
  classrooms: Classroom[]
  lastSystemReport: string | null
  teacherClasses: TeacherClass[]
  materials: Material[]
  assignmentItems: AssignmentItem[]
  attendance: AttendanceRow[]
  grades: GradeRow[]
  notifications: PortalNotification[]
  announcements: AnnouncementPost[]
  lastClassroomReport: string | null
  enrolled: StudentEnrollment[]
  availableClasses: StudentEnrollment[]
  studentAssignments: StudentAssignment[]
  quiz: QuizProgress
  parentMessages: ParentMessage[]
  lastProgressReport: string | null
}

export const APP_DATA_KEY = 'eduportal-app-data'

export const DEFAULT_APP_DATA: AppDataState = {
  userStatus: {},
  roles: [
    { name: 'Super Admin', access: 'Full system access', status: 'Enabled' },
    { name: 'Teacher', access: 'Classroom & grading access', status: 'Enabled' },
    { name: 'Student', access: 'Learning & submission access', status: 'Enabled' },
    { name: 'Parent', access: 'Monitor & communicate access', status: 'Enabled' },
  ],
  academic: {
    gradingScale: 'Percentage (0–100)',
    latePolicy: 'Accept until 3 days, −10%',
    passMark: '75',
  },
  terms: [
    { id: 'SY-2526', year: '2025–2026', semester: '1st Semester', status: 'Active' },
    {
      id: 'SY-2526-2',
      year: '2025–2026',
      semester: '2nd Semester',
      status: 'Upcoming',
    },
    { id: 'SY-2425', year: '2024–2025', semester: '2nd Semester', status: 'Closed' },
  ],
  classrooms: [
    {
      id: 'CR-101',
      name: 'Science Lab A',
      section: 'Section A',
      subject: 'Biology',
      capacity: '28/30',
    },
    {
      id: 'CR-102',
      name: 'Math Hall',
      section: 'Section B',
      subject: 'Algebra',
      capacity: '22/35',
    },
    {
      id: 'CR-204',
      name: 'English Wing',
      section: 'Section C',
      subject: 'Literature',
      capacity: '34/35',
    },
  ],
  lastSystemReport: null,
  teacherClasses: [
    {
      id: 'CL-01',
      title: 'Biology 101',
      section: 'Section A',
      schedule: 'Mon/Wed 9:00',
      students: 28,
    },
    {
      id: 'CL-02',
      title: 'Biology Lab',
      section: 'Section A',
      schedule: 'Fri 13:00',
      students: 28,
    },
    {
      id: 'CL-03',
      title: 'Environmental Sci',
      section: 'Section B',
      schedule: 'Tue/Thu 10:30',
      students: 24,
    },
  ],
  materials: [
    {
      id: 'MAT-01',
      title: 'Cell Division Notes.pdf',
      klass: 'Biology 101',
      type: 'Document',
      uploaded: 'Jul 10',
      fileName: 'Cell-Division-Notes.txt',
      fileMime: 'text/plain',
      fileData:
        'data:text/plain;charset=utf-8,' +
        encodeURIComponent(
          'Cell Division Notes\n\n• Mitosis stages\n• Meiosis overview\n• Checkpoint summary\n\n(Teacher sample attachment — open from student Materials.)',
        ),
    },
    {
      id: 'MAT-02',
      title: 'Photosynthesis.pptx',
      klass: 'Biology 101',
      type: 'Presentation',
      uploaded: 'Jul 8',
    },
    {
      id: 'MAT-03',
      title: 'Lab Safety.mp4',
      klass: 'Biology Lab',
      type: 'Video',
      uploaded: 'Jul 5',
    },
  ],
  assignmentItems: [
    {
      id: 'AS-12',
      title: 'Lab Report 3',
      kind: 'Assignment',
      klass: 'Biology Lab',
      deadline: 'Jul 18',
      status: 'Open',
      ...SAMPLE_TEACHER_ATTACHMENT,
    },
    {
      id: 'QZ-07',
      title: 'Cell Structure Quiz',
      kind: 'Quiz',
      klass: 'Biology 101',
      deadline: 'Jul 15',
      status: 'Open',
    },
    {
      id: 'AS-11',
      title: 'Reading Response',
      kind: 'Assignment',
      klass: 'Environmental Sci',
      deadline: 'Jul 12',
      status: 'Closed',
      teacherFileName: 'Reading-Prompt.txt',
      teacherFileMime: 'text/plain',
      teacherFileData:
        'data:text/plain;charset=utf-8,' +
        encodeURIComponent(
          'Reading Response prompt: Summarize chapter 4 in 400–500 words and cite two sources.',
        ),
    },
  ],
  attendance: [
    { id: 'S-01', name: 'Casey Morgan', status: 'Present' },
    { id: 'S-02', name: 'Taylor Brooks', status: 'Present' },
    { id: 'S-03', name: 'Jamie Cruz', status: 'Late' },
    { id: 'S-04', name: 'Alex Nguyen', status: 'Absent' },
    { id: 'S-05', name: 'Morgan Blake', status: 'Present' },
  ],
  grades: [
    {
      id: '1',
      student: 'Casey Morgan',
      work: 'Lab Report 3',
      score: '',
      assignmentId: 'AS-12',
      klass: 'Biology Lab',
      kind: 'Assignment',
    },
    {
      id: '2',
      student: 'Taylor Brooks',
      work: 'Lab Report 3',
      score: '',
      assignmentId: 'AS-12',
      klass: 'Biology Lab',
      kind: 'Assignment',
    },
    {
      id: '3',
      student: 'Jamie Cruz',
      work: 'Cell Structure Quiz',
      score: '88',
      assignmentId: 'QZ-07',
      klass: 'Biology 101',
      kind: 'Quiz',
      published: true,
      publishedAt: 'Jul 13',
    },
    {
      id: '4',
      student: 'Casey Morgan',
      work: 'Cell Structure Quiz',
      score: '88',
      assignmentId: 'QZ-07',
      klass: 'Biology 101',
      kind: 'Quiz',
      published: true,
      publishedAt: 'Jul 13',
    },
    {
      id: '5',
      student: 'Casey Morgan',
      work: 'Reading Response',
      score: '95',
      assignmentId: 'AS-11',
      klass: 'Environmental Sci',
      kind: 'Assignment',
      published: true,
      publishedAt: 'Jul 12',
    },
  ],
  notifications: [
    {
      id: 'n-1',
      title: 'Grade released: Cell Structure Quiz — 88',
      time: 'Jul 13',
      type: 'success',
      studentName: 'Casey Morgan',
      gradeId: '4',
    },
    {
      id: 'n-2',
      title: 'Grade released: Reading Response — 95',
      time: 'Jul 12',
      type: 'success',
      studentName: 'Casey Morgan',
      gradeId: '5',
    },
  ],
  announcements: [
    {
      id: '1',
      title: 'Lab cancellation Friday',
      audience: 'Biology Lab',
      body: 'Lab moved to next week due to facility maintenance.',
      time: 'Jul 13',
    },
  ],
  lastClassroomReport: null,
  enrolled: [
    {
      id: 'CL-01',
      title: 'Biology 101',
      teacher: 'Jordan Lee',
      section: 'Section A',
    },
    {
      id: 'CL-02',
      title: 'Biology Lab',
      teacher: 'Jordan Lee',
      section: 'Section A',
    },
  ],
  availableClasses: [
    {
      id: 'CL-03',
      title: 'Environmental Sci',
      teacher: 'Riley Chen',
      section: 'Section B',
    },
    {
      id: 'CL-04',
      title: 'Algebra II',
      teacher: 'Avery Kim',
      section: 'Section C',
    },
  ],
  studentAssignments: [
    {
      id: 'AS-12',
      title: 'Lab Report 3',
      klass: 'Biology Lab',
      deadline: 'Jul 18',
      status: 'Not submitted',
      ...SAMPLE_TEACHER_ATTACHMENT,
    },
    {
      id: 'AS-11',
      title: 'Reading Response',
      klass: 'Environmental Sci',
      deadline: 'Jul 12',
      status: 'Submitted',
      file: 'response.docx',
      fileName: 'response.docx',
      teacherFileName: 'Reading-Prompt.txt',
      teacherFileMime: 'text/plain',
      teacherFileData:
        'data:text/plain;charset=utf-8,' +
        encodeURIComponent(
          'Reading Response prompt: Summarize chapter 4 in 400–500 words and cite two sources.',
        ),
    },
  ],
  quiz: {
    answers: [null, null, null],
    score: null,
    started: false,
  },
  parentMessages: [
    {
      id: '1',
      from: 'Jordan Lee',
      to: 'You',
      body: 'Casey did well on the last quiz. Happy to discuss lab progress anytime.',
      time: 'Jul 12',
    },
  ],
  lastProgressReport: null,
}

export function loadAppData(): AppDataState {
  try {
    const raw = localStorage.getItem(APP_DATA_KEY)
    if (!raw) {
      localStorage.setItem(APP_DATA_KEY, JSON.stringify(DEFAULT_APP_DATA))
      return structuredClone(DEFAULT_APP_DATA)
    }
    const parsed = JSON.parse(raw) as Partial<AppDataState>
    const materials = (parsed.materials ?? DEFAULT_APP_DATA.materials).map(
      (m, i) => ({
        ...m,
        id: (m as Material).id || `MAT-${i + 1}`,
      }),
    )

    const defaultAssignById = new Map(
      DEFAULT_APP_DATA.assignmentItems.map((a) => [a.id, a]),
    )
    const assignmentItems = (
      parsed.assignmentItems ?? DEFAULT_APP_DATA.assignmentItems
    ).map((item) => {
      const seed = defaultAssignById.get(item.id)
      if (!seed) return item
      return {
        ...seed,
        ...item,
        teacherFileName: item.teacherFileName ?? seed.teacherFileName,
        teacherFileData: item.teacherFileData ?? seed.teacherFileData,
        teacherFileMime: item.teacherFileMime ?? seed.teacherFileMime,
      }
    })

    const defaultStudentById = new Map(
      DEFAULT_APP_DATA.studentAssignments.map((a) => [a.id, a]),
    )
    const studentAssignments = (
      parsed.studentAssignments ?? DEFAULT_APP_DATA.studentAssignments
    ).map((item) => {
      const seed = defaultStudentById.get(item.id)
      const fromTeacher = assignmentItems.find((a) => a.id === item.id)
      return {
        ...(seed ?? {}),
        ...item,
        teacherFileName:
          item.teacherFileName ??
          fromTeacher?.teacherFileName ??
          seed?.teacherFileName,
        teacherFileData:
          item.teacherFileData ??
          fromTeacher?.teacherFileData ??
          seed?.teacherFileData,
        teacherFileMime:
          item.teacherFileMime ??
          fromTeacher?.teacherFileMime ??
          seed?.teacherFileMime,
      }
    })

    return {
      ...structuredClone(DEFAULT_APP_DATA),
      ...parsed,
      materials,
      assignmentItems,
      studentAssignments,
      notifications:
        parsed.notifications ?? DEFAULT_APP_DATA.notifications,
      academic: { ...DEFAULT_APP_DATA.academic, ...parsed.academic },
      quiz: { ...DEFAULT_APP_DATA.quiz, ...parsed.quiz },
      userStatus: { ...DEFAULT_APP_DATA.userStatus, ...parsed.userStatus },
    }
  } catch {
    return structuredClone(DEFAULT_APP_DATA)
  }
}

export function saveAppData(data: AppDataState) {
  localStorage.setItem(APP_DATA_KEY, JSON.stringify(data))
}

export type { UserRole }
