import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import { LoginPage } from './auth/LoginPage'
import { ProtectedRoute } from './auth/ProtectedRoute'
import { HomePage } from './pages/HomePage'
import { ChatWidget } from './chatbot/ChatWidget'
import { AppDataProvider } from './data/AppDataContext'

import { SuperAdminLayout } from './roles/super-admin/SuperAdminLayout'
import { SuperAdminDashboard } from './roles/super-admin/SuperAdminDashboard'
import { ManageUsers } from './roles/super-admin/users/ManageUsers'
import { ManageRoles } from './roles/super-admin/roles/ManageRoles'
import { AcademicSettings } from './roles/super-admin/academic/AcademicSettings'
import { SchoolYearSemesters } from './roles/super-admin/school-year/SchoolYearSemesters'
import { ManageClassrooms } from './roles/super-admin/classrooms/ManageClassrooms'
import { ClassroomRecords } from './roles/super-admin/records/ClassroomRecords'
import { SystemReports } from './roles/super-admin/reports/SystemReports'

import { TeacherLayout } from './roles/teacher/TeacherLayout'
import { TeacherDashboard } from './roles/teacher/TeacherDashboard'
import { ManageClasses } from './roles/teacher/classes/ManageClasses'
import { LearningMaterials } from './roles/teacher/materials/LearningMaterials'
import { AssignmentsQuizzes } from './roles/teacher/assignments/AssignmentsQuizzes'
import { RecordAttendance } from './roles/teacher/attendance/RecordAttendance'
import { GradeWork } from './roles/teacher/grading/GradeWork'
import { PostAnnouncements } from './roles/teacher/announcements/PostAnnouncements'
import { StudentPerformance } from './roles/teacher/performance/StudentPerformance'
import { ClassroomReports } from './roles/teacher/reports/ClassroomReports'

import { StudentLayout } from './roles/student/StudentLayout'
import { StudentDashboard } from './roles/student/StudentDashboard'
import { JoinClasses } from './roles/student/classes/JoinClasses'
import { ClassSchedule } from './roles/student/schedule/ClassSchedule'
import { AccessMaterials } from './roles/student/materials/AccessMaterials'
import { SubmitAssignments } from './roles/student/assignments/SubmitAssignments'
import { TakeQuizzes } from './roles/student/quizzes/TakeQuizzes'
import { ViewGrades } from './roles/student/grades/ViewGrades'
import { ViewAttendance } from './roles/student/attendance/ViewAttendance'
import { StudentAnnouncements } from './roles/student/announcements/Announcements'

import { ParentLayout } from './roles/parent/ParentLayout'
import { ParentDashboard } from './roles/parent/ParentDashboard'
import { ParentAttendance } from './roles/parent/attendance/ViewAttendance'
import { AcademicPerformance } from './roles/parent/performance/AcademicPerformance'
import { AssignmentDeadlines } from './roles/parent/deadlines/AssignmentDeadlines'
import { ParentAnnouncements } from './roles/parent/announcements/Announcements'
import { ClassSchedules } from './roles/parent/schedule/ClassSchedules'
import { CommunicateTeachers } from './roles/parent/communication/CommunicateTeachers'
import { ProgressReports } from './roles/parent/reports/ProgressReports'

export default function App() {
  return (
    <AuthProvider>
      <AppDataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute allowed={['super-admin']} />}>
              <Route path="/super-admin" element={<SuperAdminLayout />}>
                <Route index element={<SuperAdminDashboard />} />
                <Route path="users" element={<ManageUsers />} />
                <Route path="roles" element={<ManageRoles />} />
                <Route path="academic" element={<AcademicSettings />} />
                <Route path="school-year" element={<SchoolYearSemesters />} />
                <Route path="classrooms" element={<ManageClassrooms />} />
                <Route path="records" element={<ClassroomRecords />} />
                <Route path="reports" element={<SystemReports />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowed={['teacher']} />}>
              <Route path="/teacher" element={<TeacherLayout />}>
                <Route index element={<TeacherDashboard />} />
                <Route path="classes" element={<ManageClasses />} />
                <Route path="materials" element={<LearningMaterials />} />
                <Route path="assignments" element={<AssignmentsQuizzes />} />
                <Route path="attendance" element={<RecordAttendance />} />
                <Route path="grading" element={<GradeWork />} />
                <Route path="announcements" element={<PostAnnouncements />} />
                <Route path="performance" element={<StudentPerformance />} />
                <Route path="reports" element={<ClassroomReports />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowed={['student']} />}>
              <Route path="/student" element={<StudentLayout />}>
                <Route index element={<StudentDashboard />} />
                <Route path="classes" element={<JoinClasses />} />
                <Route path="schedule" element={<ClassSchedule />} />
                <Route path="materials" element={<AccessMaterials />} />
                <Route path="assignments" element={<SubmitAssignments />} />
                <Route path="quizzes" element={<TakeQuizzes />} />
                <Route path="grades" element={<ViewGrades />} />
                <Route path="attendance" element={<ViewAttendance />} />
                <Route path="announcements" element={<StudentAnnouncements />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowed={['parent']} />}>
              <Route path="/parent" element={<ParentLayout />}>
                <Route index element={<ParentDashboard />} />
                <Route path="attendance" element={<ParentAttendance />} />
                <Route path="performance" element={<AcademicPerformance />} />
                <Route path="deadlines" element={<AssignmentDeadlines />} />
                <Route path="announcements" element={<ParentAnnouncements />} />
                <Route path="schedule" element={<ClassSchedules />} />
                <Route path="communication" element={<CommunicateTeachers />} />
                <Route path="reports" element={<ProgressReports />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ChatWidget />
        </BrowserRouter>
      </AppDataProvider>
    </AuthProvider>
  )
}
