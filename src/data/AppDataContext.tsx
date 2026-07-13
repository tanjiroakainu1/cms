import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  DEFAULT_APP_DATA,
  loadAppData,
  saveAppData,
  type AppDataState,
  type AnnouncementPost,
  type AssignmentItem,
  type AttendanceRow,
  type AttendanceStatus,
  type Classroom,
  type GradeRow,
  type Material,
  type ParentMessage,
  type PortalNotification,
  type QuizProgress,
  type RoleRow,
  type SchoolTerm,
  type StudentAssignment,
  type StudentEnrollment,
  type TeacherClass,
  type AcademicSettingsData,
} from './appData'

type PatchFn = (prev: AppDataState) => AppDataState

interface AppDataContextValue {
  data: AppDataState
  setUserStatus: (id: string, status: string) => void
  setRoles: (roles: RoleRow[]) => void
  setAcademic: (academic: AcademicSettingsData) => void
  setTerms: (terms: SchoolTerm[]) => void
  setClassrooms: (rooms: Classroom[]) => void
  setLastSystemReport: (value: string | null) => void
  setTeacherClasses: (rows: TeacherClass[]) => void
  setMaterials: (rows: Material[]) => void
  setAssignmentItems: (rows: AssignmentItem[]) => void
  setAttendance: (rows: AttendanceRow[]) => void
  updateAttendanceStatus: (id: string, status: AttendanceStatus) => void
  setGrades: (rows: GradeRow[]) => void
  updateGradeScore: (id: string, score: string) => void
  publishGrades: () => { published: number; notified: string[] }
  setAnnouncements: (rows: AnnouncementPost[]) => void
  setLastClassroomReport: (value: string | null) => void
  setEnrolled: (rows: StudentEnrollment[]) => void
  setAvailableClasses: (rows: StudentEnrollment[]) => void
  setStudentAssignments: (rows: StudentAssignment[]) => void
  submitStudentAssignment: (
    id: string,
    studentName: string,
    file: { fileName: string; fileData: string; fileMime: string },
  ) => void
  setQuiz: (quiz: QuizProgress) => void
  setParentMessages: (rows: ParentMessage[]) => void
  setLastProgressReport: (value: string | null) => void
  resetAppData: () => void
}

const AppDataContext = createContext<AppDataContextValue | null>(null)

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppDataState>(() => loadAppData())

  const commit = useCallback((updater: PatchFn) => {
    setData((prev) => {
      const next = updater(prev)
      saveAppData(next)
      return next
    })
  }, [])

  const value = useMemo<AppDataContextValue>(
    () => ({
      data,
      setUserStatus: (id, status) =>
        commit((prev) => ({
          ...prev,
          userStatus: { ...prev.userStatus, [id]: status },
        })),
      setRoles: (roles) => commit((prev) => ({ ...prev, roles })),
      setAcademic: (academic) => commit((prev) => ({ ...prev, academic })),
      setTerms: (terms) => commit((prev) => ({ ...prev, terms })),
      setClassrooms: (classrooms) =>
        commit((prev) => ({ ...prev, classrooms })),
      setLastSystemReport: (lastSystemReport) =>
        commit((prev) => ({ ...prev, lastSystemReport })),
      setTeacherClasses: (teacherClasses) =>
        commit((prev) => ({ ...prev, teacherClasses })),
      setMaterials: (materials) => commit((prev) => ({ ...prev, materials })),
      setAssignmentItems: (assignmentItems) =>
        commit((prev) => ({ ...prev, assignmentItems })),
      setAttendance: (attendance) =>
        commit((prev) => ({ ...prev, attendance })),
      updateAttendanceStatus: (id, status) =>
        commit((prev) => ({
          ...prev,
          attendance: prev.attendance.map((s) =>
            s.id === id ? { ...s, status } : s,
          ),
        })),
      setGrades: (grades) => commit((prev) => ({ ...prev, grades })),
      updateGradeScore: (id, score) =>
        commit((prev) => ({
          ...prev,
          grades: prev.grades.map((g) =>
            g.id === id
              ? {
                  ...g,
                  score,
                  // Editing an already-published score keeps it released
                  published: g.published && score !== '' ? true : g.published,
                }
              : g,
          ),
        })),
      publishGrades: () => {
        let published = 0
        const notified: string[] = []
        const stamp = new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        })

        commit((prev) => {
          const freshNotes: PortalNotification[] = []
          const grades = prev.grades.map((g) => {
            if (!g.score.trim() || g.published) return g
            published += 1
            notified.push(`${g.student}: ${g.work} (${g.score})`)
            const noteId = `n-${Date.now()}-${g.id}`
            freshNotes.push({
              id: noteId,
              title: `Grade released: ${g.work} — ${g.score}`,
              time: stamp,
              type: 'success',
              studentName: g.student,
              gradeId: g.id,
            })
            return {
              ...g,
              published: true,
              publishedAt: stamp,
            }
          })
          return {
            ...prev,
            grades,
            notifications: [...freshNotes, ...prev.notifications],
          }
        })

        return { published, notified }
      },
      setAnnouncements: (announcements) =>
        commit((prev) => ({ ...prev, announcements })),
      setLastClassroomReport: (lastClassroomReport) =>
        commit((prev) => ({ ...prev, lastClassroomReport })),
      setEnrolled: (enrolled) => commit((prev) => ({ ...prev, enrolled })),
      setAvailableClasses: (availableClasses) =>
        commit((prev) => ({ ...prev, availableClasses })),
      setStudentAssignments: (studentAssignments) =>
        commit((prev) => ({ ...prev, studentAssignments })),
      submitStudentAssignment: (id, studentName, file) =>
        commit((prev) => {
          const studentAssignments = prev.studentAssignments.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status: 'Submitted' as const,
                  file: file.fileName,
                  fileName: file.fileName,
                  fileData: file.fileData,
                  fileMime: file.fileMime,
                }
              : a,
          )
          const assignment = studentAssignments.find((a) => a.id === id)
          let grades = prev.grades.map((g) => {
            const matchesAssignment =
              g.assignmentId === id ||
              (assignment && g.work === assignment.title)
            const matchesStudent =
              g.student.toLowerCase() === studentName.toLowerCase()
            if (matchesAssignment && matchesStudent) {
              return {
                ...g,
                assignmentId: id,
                fileName: file.fileName,
                fileData: file.fileData,
                fileMime: file.fileMime,
              }
            }
            return g
          })
          const already = grades.some(
            (g) =>
              (g.assignmentId === id ||
                (assignment && g.work === assignment?.title)) &&
              g.student.toLowerCase() === studentName.toLowerCase(),
          )
          if (!already && assignment) {
            const teacherItem = prev.assignmentItems.find(
              (i) => i.id === id,
            )
            grades = [
              {
                id: `g-${Date.now()}`,
                student: studentName,
                work: assignment.title,
                score: '',
                assignmentId: id,
                fileName: file.fileName,
                fileData: file.fileData,
                fileMime: file.fileMime,
                klass: assignment.klass,
                kind: teacherItem?.kind ?? 'Assignment',
              },
              ...grades,
            ]
          }
          return { ...prev, studentAssignments, grades }
        }),
      setQuiz: (quiz) => commit((prev) => ({ ...prev, quiz })),
      setParentMessages: (parentMessages) =>
        commit((prev) => ({ ...prev, parentMessages })),
      setLastProgressReport: (lastProgressReport) =>
        commit((prev) => ({ ...prev, lastProgressReport })),
      resetAppData: () => {
        const fresh = structuredClone(DEFAULT_APP_DATA)
        saveAppData(fresh)
        setData(fresh)
      },
    }),
    [data, commit],
  )

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  )
}

export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider')
  return ctx
}
