import type { UserRole } from '../types'

export type ChatAudience = UserRole | 'guest'

export interface KnowledgeEntry {
  id: string
  audience: ChatAudience[] | 'all'
  keywords: string[]
  question: string
  answer: string
}

export interface QuickQuestion {
  label: string
  prompt: string
}

/** Role / guest quick prompts shown inside the floating chatbot */
export const QUICK_QUESTIONS: Record<ChatAudience, QuickQuestion[]> = {
  guest: [
    { label: 'What is EduPortal?', prompt: 'What is EduPortal and how does the system work?' },
    { label: 'How do I register?', prompt: 'How do I register an account for a role?' },
    { label: 'Demo logins', prompt: 'What are the demo login credentials for each role?' },
    { label: 'System flow', prompt: 'Explain the system flow from home to dashboard.' },
    { label: 'Four roles', prompt: 'What are the four roles and what can each do?' },
    { label: 'Home page', prompt: 'What will I find on the public home page for non-users?' },
    { label: 'Login vs register', prompt: 'What’s the difference between Login and Register in EduPortal?' },
    { label: 'Hamburger menu', prompt: 'How does the hamburger menu and sidebar work?' },
    { label: 'Chatbot', prompt: 'What can EduBot help me with in this system?' },
    { label: 'Modules', prompt: 'What are the main modules inside EduPortal?' },
    { label: 'Study tip', prompt: 'Give a useful study tip for students outside this system.' },
    { label: 'What is GPA?', prompt: 'What is GPA and how does it relate to EduPortal grading?' },
    { label: 'Developer', prompt: 'Who developed EduPortal?' },
    { label: 'Data saved?', prompt: 'Is my data saved when I navigate between pages?' },
  ],
  'super-admin': [
    { label: 'Manage users', prompt: 'How do I manage and register users as Super Admin?' },
    { label: 'Manage roles', prompt: 'How do I manage role permissions as Super Admin?' },
    { label: 'Academic settings', prompt: 'How do I configure academic settings like grading scale and pass mark?' },
    { label: 'School year', prompt: 'How do I activate a school year or semester?' },
    { label: 'Classrooms', prompt: 'How do I create classrooms and monitor capacity?' },
    { label: 'Classroom records', prompt: 'How do I view all classroom records school-wide?' },
    { label: 'System reports', prompt: 'What system-wide reports can Super Admin generate?' },
    { label: 'Dashboard stats', prompt: 'What does the Super Admin dashboard show me?' },
    { label: 'Demo accounts', prompt: 'Which seeded accounts exist for Super Admin testing?' },
    { label: 'Sidebar nav', prompt: 'What sidebar pages does Super Admin have?' },
    { label: 'Best practice', prompt: 'What are outside-world best practices for school system admins?' },
    { label: 'Developer', prompt: 'Who is the developer of EduPortal?' },
  ],
  teacher: [
    { label: 'Create class', prompt: 'How do I create and manage my classes as a teacher?' },
    { label: 'Record attendance', prompt: 'How do I record student attendance?' },
    { label: 'Create assignment', prompt: 'How do I create assignments and quizzes?' },
    { label: 'Grade work', prompt: 'How do I grade assignments and publish scores?' },
    { label: 'Upload materials', prompt: 'How do I upload learning materials?' },
    { label: 'Post announcement', prompt: 'How do I post a classroom announcement?' },
    { label: 'Student performance', prompt: 'How do I view student performance in my classes?' },
    { label: 'Classroom reports', prompt: 'What classroom reports can teachers generate?' },
    { label: 'Dashboard', prompt: 'What does the Teacher dashboard show and which quick actions exist?' },
    { label: 'Late vs absent', prompt: 'How should I mark students Late versus Absent in attendance?' },
    { label: 'Notify parents', prompt: 'Do published grades and announcements notify parents?' },
    { label: 'Teaching tip', prompt: 'Share an outside-world teaching tip for engagement.' },
    { label: 'Developer', prompt: 'Who built EduPortal?' },
  ],
  student: [
    { label: 'Join a class', prompt: 'How do I join a class as a student?' },
    { label: 'Class schedule', prompt: 'Where do I find my class schedule?' },
    { label: 'Submit work', prompt: 'How do I submit an assignment?' },
    { label: 'Take a quiz', prompt: 'How do online quizzes and auto-scoring work?' },
    { label: 'View grades', prompt: 'Where can I see my grades?' },
    { label: 'View attendance', prompt: 'Where can I see my attendance records?' },
    { label: 'Materials', prompt: 'How do I download learning materials?' },
    { label: 'Announcements', prompt: 'Where do I read classroom and school announcements?' },
    { label: 'Dashboard', prompt: 'What does the Student dashboard show me?' },
    { label: 'Deadlines', prompt: 'How do I know when assignments and quizzes are due?' },
    { label: 'Class code', prompt: 'How do class codes work when joining a class?' },
    { label: 'Study tip', prompt: 'Give me a proven outside-world study technique.' },
    { label: 'Developer', prompt: 'Who is the developer behind EduPortal?' },
  ],
  parent: [
    { label: 'View attendance', prompt: 'How can I view my child’s attendance?' },
    { label: 'Track grades', prompt: 'How do I monitor academic performance?' },
    { label: 'Deadlines', prompt: 'Where do I see assignment deadlines?' },
    { label: 'Message teacher', prompt: 'How do I communicate with teachers?' },
    { label: 'Progress report', prompt: 'How do I generate a progress report?' },
    { label: 'Class schedule', prompt: 'How do I view my child’s class schedule?' },
    { label: 'Announcements', prompt: 'Where do I see school and classroom announcements?' },
    { label: 'Linked student', prompt: 'What is a linked student and how does it work for parents?' },
    { label: 'Dashboard', prompt: 'What does the Parent dashboard show me?' },
    { label: 'Alerts', prompt: 'What kinds of alerts appear for parents in EduPortal?' },
    { label: 'Register as parent', prompt: 'How do I register a Parent account correctly?' },
    { label: 'Parent tip', prompt: 'Share an outside-world tip for supporting learning at home.' },
    { label: 'Developer', prompt: 'Who developed this school system?' },
  ],
}

/** Large inserted knowledge used by EduBot for in-system questions */
export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
    {
      id: 'sys-persist',
      audience: 'all',
      keywords: [
        'persist',
        'saved',
        'save data',
        'localstorage',
        'navigate',
        'redirect',
        'lost data',
      ],
      question: 'Is my data saved when I navigate?',
      answer:
        'Yes. EduPortal saves your work in browser storage (eduportal-app-data and accounts/session). Creating classes, marking attendance, grading, submitting assignments, quiz answers, announcements, messages, academic settings, and enrollments all persist when you redirect between pages or refresh. Login accounts also stay saved.',
    },
    {
      id: 'dev-1',
      audience: 'all',
      keywords: [
        'developer',
        'raminder',
        'jangao',
        'who built',
        'who developed',
        'creator',
        'author',
        'made by',
      ],
      question: 'Who developed EduPortal?',
      answer:
        'EduPortal was developed by Raminder Jangao (Developer). The public home flow, role dashboards, hamburger/sidebar navigation, login & registration, and EduBot assistant were crafted to feel responsive, clear, and human — built for admins, teachers, students, and parents.',
    },
    {
      id: 'sys-1',
      audience: 'all',
      keywords: ['eduportal', 'what is', 'system', 'about', 'overview'],
      question: 'What is EduPortal?',
      answer:
        'EduPortal is a school management system with four roles: Super Admin, Teacher, Student, and Parent. Guests start on the public home page, then login or register. Each role gets a dashboard, hamburger menu, sidebar, and feature tools for classrooms, attendance, assignments, quizzes, grades, materials, announcements, and reports. Developed by Raminder Jangao. Your actions are saved across page navigation.',
    },
  {
    id: 'sys-2',
    audience: 'all',
    keywords: ['flow', 'how it works', 'home', 'guest', 'steps'],
    question: 'Explain the system flow',
    answer:
      'Flow: 1) Visit Home as a guest and learn roles/modules. 2) Login or Register. 3) You are routed to your role dashboard. 4) Use the sidebar or hamburger to open features. 5) Logout returns you to Home. Seeded demo accounts always work for quick access.',
  },
  {
    id: 'sys-3',
    audience: 'all',
    keywords: ['demo', 'credentials', 'password', 'login', 'quick access'],
    question: 'Demo login credentials',
    answer:
      'Demo accounts: Super Admin admin@eduportal.local / admin123 · Teacher teacher@eduportal.local / teach123 · Student student@eduportal.local / stud123 · Parent parent@eduportal.local / parent123. On Login you can Fill form or Enter dashboard for any role.',
  },
  {
    id: 'sys-4',
    audience: 'all',
    keywords: ['register', 'sign up', 'create account', 'registration'],
    question: 'How to register',
    answer:
      'Open Login → Register tab (or /login?mode=register). Enter full name, choose a role, email, and password (min 6 characters). Parents must add a linked student name. After register you enter that role’s dashboard immediately. Accounts are stored in the browser.',
  },
  {
    id: 'sys-5',
    audience: 'all',
    keywords: ['roles', 'four roles', 'permissions', 'who can'],
    question: 'What are the four roles?',
    answer:
      'Super Admin: system config, users, classrooms, academic settings, school-wide reports. Teacher: classes, materials, assignments/quizzes, attendance, grading, announcements. Student: join classes, schedule, materials, submit work, quizzes, grades, attendance. Parent: monitor linked student attendance, performance, deadlines, message teachers, progress reports.',
  },
  {
    id: 'sys-6',
    audience: 'all',
    keywords: ['sidebar', 'hamburger', 'menu', 'navigation', 'responsive'],
    question: 'How does navigation work?',
    answer:
      'On phones/tablets, tap the hamburger to open the slide-in sidebar. On desktop, the sidebar stays visible and can collapse to icons with the panel button. Feature pages also appear as Quick Access buttons on each dashboard.',
  },
  {
    id: 'sys-7',
    audience: 'all',
    keywords: ['modules', 'features', 'attendance', 'assignments', 'materials'],
    question: 'Main modules',
    answer:
      'Core modules: User management, Classroom management, Attendance, Assignments, Quizzes, Learning materials, Grades, Announcements, Messaging, Reports & analytics, Notifications, System admin (roles/settings). Role permissions decide which screens you can open.',
  },
  {
    id: 'sa-1',
    audience: ['super-admin'],
    keywords: ['manage users', 'register user', 'deactivate', 'user directory'],
    question: 'Manage users as Super Admin',
    answer:
      'Open Users in the sidebar. Register new accounts with name, email, password, and role (parents need a linked student). The directory lists all seeded + registered accounts. Use Deactivate buttons to mark accounts inactive. Creating users here keeps you signed in as admin.',
  },
  {
    id: 'sa-2',
    audience: ['super-admin'],
    keywords: ['system reports', 'audit', 'activity', 'generate report'],
    question: 'System-wide reports',
    answer:
      'Open Reports to generate attendance, assignment completion, quiz performance, student performance, classroom activity, and user activity audit summaries. Charts on the reports page visualize system health; Generate then download PDF (demo).',
  },
  {
    id: 'sa-3',
    audience: ['super-admin'],
    keywords: ['school year', 'semester', 'activate term'],
    question: 'School year and semesters',
    answer:
      'Open School Year. Add terms with year label and semester. Activate a term to make it the active school period; previous Active terms close automatically. Use this before opening enrollment for a new term.',
  },
  {
    id: 'sa-4',
    audience: ['super-admin'],
    keywords: ['classroom', 'capacity', 'section', 'create classroom'],
    question: 'Classrooms and capacity',
    answer:
      'Open Classrooms to create rooms with section, subject, and capacity. Capacity shows as enrolled/max. Records page lets you search all classroom records school-wide. Near-full rooms (like 98%) should be flagged in reports.',
  },
  {
    id: 'sa-5',
    audience: ['super-admin'],
    keywords: ['academic settings', 'grading scale', 'pass mark', 'late policy'],
    question: 'Academic settings',
    answer:
      'Academic Settings configure grading scale (percentage, letter, GPA), late submission policy, and passing mark. Save applies system-wide academic rules teachers and reports should follow.',
  },
  {
    id: 't-1',
    audience: ['teacher'],
    keywords: ['attendance', 'present', 'late', 'absent', 'mark'],
    question: 'Record attendance',
    answer:
      'Open Attendance. Mark each student Present, Late, or Absent. Use Mark all present for a fast start, then adjust. Save attendance to store today’s roster status for reports and parent monitoring.',
  },
  {
    id: 't-2',
    audience: ['teacher'],
    keywords: ['assignment', 'quiz', 'create', 'deadline'],
    question: 'Create assignments and quizzes',
    answer:
      'Open Assignments. Choose Assignment or Quiz, pick a class, set a deadline, then Create. Items appear in your list with Open/Closed status. Students see deadlines; parents see them under Deadlines.',
  },
  {
    id: 't-3',
    audience: ['teacher'],
    keywords: ['grade', 'publish', 'score', 'grading'],
    question: 'Grade and publish',
    answer:
      'Open Teacher → Grading. Enter scores, then click Publish grades. Each newly scored item is released to the student’s Grades page and dashboard notifications (parents of that student see the same alert). Status shows Ready to publish vs Released.',
  },
  {
    id: 't-4',
    audience: ['teacher'],
    keywords: ['materials', 'upload', 'notes', 'presentation', 'video'],
    question: 'Upload materials',
    answer:
      'Open Materials. Enter a title, choose class and type (Document, Presentation, Video), then Upload. Students can download shared resources from their Materials page.',
  },
  {
    id: 't-5',
    audience: ['teacher'],
    keywords: ['announcement', 'post', 'notify'],
    question: 'Post announcements',
    answer:
      'Open Announce. Write a title and message, choose an audience class (or all your classes), then Post. Students and parents receive classroom/school announcement feeds.',
  },
  {
    id: 't-6',
    audience: ['teacher'],
    keywords: ['classroom reports', 'teacher report'],
    question: 'Teacher reports',
    answer:
      'Reports include attendance, assignment, quiz, and classroom activity summaries for your classes. Generate then download. Pair with Performance for academic insights.',
  },
  {
    id: 's-1',
    audience: ['student'],
    keywords: ['join', 'enroll', 'class code'],
    question: 'Join a class',
    answer:
      'Open Classes. Enter a class code and Join, or Enroll from available classes. Enrolled classes appear in your directory and feed your schedule, materials, and assignments.',
  },
  {
    id: 's-2',
    audience: ['student'],
    keywords: ['submit', 'assignment', 'upload file'],
    question: 'Submit assignments',
    answer:
      'Open Assignments. For pending items tap Submit file. Status becomes Submitted with a submission filename. Check deadlines and announcements for due dates.',
  },
  {
    id: 's-3',
    audience: ['student'],
    keywords: ['quiz', 'take quiz', 'auto score', 'score'],
    question: 'Take quizzes',
    answer:
      'Open Quizzes → Start quiz. Answer all questions, Submit, and EduPortal auto-calculates your percentage score into quiz history. Released scores also appear under Grades.',
  },
  {
    id: 's-4',
    audience: ['student'],
    keywords: ['grades', 'overall', 'view grades'],
    question: 'View grades',
    answer:
      'Open Grades for overall, assignment, quiz, and lab averages plus detail rows. Attendance is on the Attendance page with present/late/absent history.',
  },
  {
    id: 's-5',
    audience: ['student'],
    keywords: ['materials', 'download', 'notes'],
    question: 'Access materials',
    answer:
      'Open Materials to browse documents, presentations, and videos shared by teachers. Use Download buttons to save resources locally (demo).',
  },
  {
    id: 's-6',
    audience: ['student'],
    keywords: ['schedule', 'timetable'],
    question: 'Class schedule',
    answer:
      'Open Schedule for your weekly timetable with day, time, class, room, and teacher. Parents see a linked schedule under their Schedule page.',
  },
  {
    id: 'p-1',
    audience: ['parent'],
    keywords: ['attendance', 'absent', 'late', 'child'],
    question: 'View child attendance',
    answer:
      'Open Attendance to see present/late/absent counts and recent history for your linked student (example: Casey Morgan for the demo parent). Alerts also appear on the Parent Dashboard.',
  },
  {
    id: 'p-2',
    audience: ['parent'],
    keywords: ['performance', 'grades', 'academic'],
    question: 'Monitor performance',
    answer:
      'Open Performance for overall and subject averages plus recent graded items. Progress Reports can generate a printable midterm-style summary.',
  },
  {
    id: 'p-3',
    audience: ['parent'],
    keywords: ['deadline', 'due', 'assignment deadline'],
    question: 'Assignment deadlines',
    answer:
      'Open Deadlines for upcoming and past due assignments/quizzes with Pending, Open, or Submitted status so you can help your student stay on track.',
  },
  {
    id: 'p-4',
    audience: ['parent'],
    keywords: ['message', 'communicate', 'teacher', 'chat'],
    question: 'Message teachers',
    answer:
      'Open Messages. Choose a teacher, write your note, and Send. Conversation history stays in the thread so you can follow up on progress or concerns.',
  },
  {
    id: 'p-5',
    audience: ['parent'],
    keywords: ['progress report', 'generate report'],
    question: 'Progress reports',
    answer:
      'Open Reports → Generate report for a summary of overall grade, strengths, and attendance. Download PDF is available in demo mode.',
  },
  {
    id: 'out-1',
    audience: 'all',
    keywords: ['study tip', 'pomodoro', 'study technique', 'learning tip'],
    question: 'Study tip',
    answer:
      'Outside EduPortal: try the Pomodoro method — 25 minutes focused study, 5 minutes break, repeat 4 times, then take a longer break. Combine with active recall (self-quizzing) instead of only re-reading notes.',
  },
  {
    id: 'out-2',
    audience: 'all',
    keywords: ['teaching tip', 'engagement', 'classroom tip'],
    question: 'Teaching tip',
    answer:
      'Outside tip: start class with a 2-minute retrieval warm-up (3 questions from last lesson). It boosts memory and settles attention before new content. Then use EduPortal to assign a short quiz or material follow-up.',
  },
  {
    id: 'out-3',
    audience: 'all',
    keywords: ['parent tip', 'home', 'support learning'],
    question: 'Parent tip',
    answer:
      'Outside tip: create a predictable homework window (same time/place daily), keep devices away during that block, and ask your child to explain one thing they learned — teaching others strengthens understanding. Use EduPortal deadlines and grades to coach, not just check.',
  },
  {
    id: 'out-4',
    audience: 'all',
    keywords: ['admin', 'best practice', 'data privacy', 'school admin'],
    question: 'Admin best practices',
    answer:
      'Outside best practices: enforce least-privilege roles, keep an academic calendar published early, and audit user access each term. In EduPortal use Roles, Academic Settings, School Year, Classrooms, and Reports to put that into practice.',
  },
  {
    id: 'out-6',
    audience: 'all',
    keywords: ['gpa', 'grade point average'],
    question: 'What is GPA?',
    answer:
      'GPA (Grade Point Average) summarizes academic performance on a scale (often 0.0–4.0). EduPortal Academic Settings can use Percentage, Letter, or GPA scales. Outside campuses: A≈4.0, B≈3.0, C≈2.0 — weighted averages matter for scholarships and college admissions.',
  },
  {
    id: 'out-5',
    audience: 'all',
    keywords: ['hello', 'hi', 'hey', 'help', 'edubot', 'chatbot'],
    question: 'Greeting / EduBot',
    answer:
      'Hi! I’m EduBot ✨ — your floating guide for EduPortal and outside-world answers. Tap role-based quick questions for navigational help (logins, attendance, grades, reports, messages) or ask freeform topics like photosynthesis, study methods, and GPA.',
  },
  {
    id: 'sys-8',
    audience: 'all',
    keywords: ['home page', 'non-user', 'public home', 'landing'],
    question: 'Public home for non-users',
    answer:
      'The Home page (/) is for guests: EduPortal brand hero, system flow steps, four role explanations, shared modules, and Login/Register CTAs. It has a responsive hamburger for section links. Logged-in users who visit / are redirected to their role dashboard.',
  },
  {
    id: 'sys-9',
    audience: 'all',
    keywords: ['login vs register', 'difference', 'sign in', 'sign up'],
    question: 'Login vs Register',
    answer:
      'Login signs in an existing seeded or registered account with email + password (or Quick Access Fill/Enter). Register creates a new account for Super Admin, Teacher, Student, or Parent, then opens that role’s dashboard. Parents must provide a linked student name during registration.',
  },
  {
    id: 'sa-7',
    audience: ['super-admin'],
    keywords: ['manage roles', 'toggle role', 'permissions', 'role page'],
    question: 'Manage roles',
    answer:
      'Open Roles in the Super Admin sidebar. You can review each role template (Super Admin, Teacher, Student, Parent) and Toggle Enabled/Disabled status. Role-based access control decides which dashboards and routes a signed-in user can open.',
  },
  {
    id: 'sa-8',
    audience: ['super-admin'],
    keywords: ['dashboard stats', 'super admin dashboard', 'sidebar pages'],
    question: 'Super Admin dashboard & nav',
    answer:
      'The Super Admin dashboard shows registered user counts by role, classrooms, school years, and charts, plus Quick Access and recent activity. Sidebar pages: Dashboard, Users, Roles, Academic, School Year, Classrooms, Records, Reports.',
  },
  {
    id: 'sa-9',
    audience: ['super-admin'],
    keywords: ['classroom records', 'search records', 'school-wide records'],
    question: 'Classroom records',
    answer:
      'Open Records to search school-wide classroom records by ID or subject. You’ll see teacher, student count, and attendance notes (e.g. avg attendance). Use Clear filter to reset the search.',
  },
  {
    id: 'sa-10',
    audience: ['super-admin'],
    keywords: ['seeded accounts', 'sysadmin', 'admin testing'],
    question: 'Seeded Super Admin accounts',
    answer:
      'Seeded Super Admin accounts include Alex Rivera (admin@eduportal.local / admin123) and Morgan Blake (sysadmin@eduportal.local / admin123). Additional teachers, students, and parents are also seeded for end-to-end testing.',
  },
  {
    id: 't-7',
    audience: ['teacher'],
    keywords: ['create class', 'manage classes', 'my classes'],
    question: 'Create and manage classes',
    answer:
      'Open Classes. Enter title, section, and schedule, then Create class. Your class list shows ID, title, section, schedule, and student count. Classes feed attendance, materials, assignments, and performance tools.',
  },
  {
    id: 't-8',
    audience: ['teacher'],
    keywords: ['late versus absent', 'late vs absent', 'mark late'],
    question: 'Late vs Absent',
    answer:
      'Use Present when the student is on time, Late when they arrive after the start window, and Absent when they did not attend. Attendance history powers classroom reports and what parents see on their Attendance page.',
  },
  {
    id: 't-9',
    audience: ['teacher'],
    keywords: ['notify parents', 'parents notified', 'publish notify'],
    question: 'Do grades and announcements notify parents?',
    answer:
      'Yes in EduPortal’s demo flow: publishing grades notes that students and parents are notified, and posting announcements states students and parents are notified. Parents also see alerts on their dashboard and announcement feed.',
  },
  {
    id: 't-10',
    audience: ['teacher'],
    keywords: ['teacher dashboard', 'quick actions teacher'],
    question: 'Teacher dashboard',
    answer:
      'Teacher dashboard shows classes, pending grades, attendance today, and open quizzes. Quick Access links jump to Classes, Materials, Assignments, Attendance, Grading, Announce, Performance, and Reports. The Today feed highlights grading and quiz activity.',
  },
  {
    id: 's-7',
    audience: ['student'],
    keywords: ['student dashboard', 'due this week'],
    question: 'Student dashboard',
    answer:
      'Student dashboard shows enrolled classes, due-this-week count, overall grade, and attendance rate, with Quick Access to Classes, Schedule, Materials, Assignments, Quizzes, Grades, Attendance, and Announcements, plus notification cards.',
  },
  {
    id: 's-8',
    audience: ['student'],
    keywords: ['class code', 'join with code', 'bio101'],
    question: 'Class codes',
    answer:
      'On Classes, use Join with class code (example style: BIO101). After Join, the class appears in your enrolled list. You can also Enroll from the Available to join table when teachers/admins open enrollment.',
  },
  {
    id: 's-9',
    audience: ['student'],
    keywords: ['due date', 'when due', 'assignment due', 'know deadlines'],
    question: 'Knowing deadlines as a student',
    answer:
      'Watch Assignments for due dates and status, Quizzes for open quizzes, Announcements for reminders, and Dashboard notifications for upcoming items. Parents mirrored deadlines appear on their Deadlines page.',
  },
  {
    id: 's-10',
    audience: ['student'],
    keywords: ['student announcements', 'read announcements'],
    question: 'Student announcements',
    answer:
      'Open Announcements to read classroom posts, school-wide notices, and assignment reminders in one inbox feed.',
  },
  {
    id: 'p-6',
    audience: ['parent'],
    keywords: ['linked student', 'link student', 'parent register'],
    question: 'Linked student for parents',
    answer:
      'A linked student connects a Parent account to a learner’s academic data. During Register as Parent you must enter the student name (demo: Casey Morgan). The Parent dashboard and tools then show that student’s attendance, grades, deadlines, schedule, and reports.',
  },
  {
    id: 'p-7',
    audience: ['parent'],
    keywords: ['parent dashboard', 'parent alerts'],
    question: 'Parent dashboard & alerts',
    answer:
      'Parent dashboard shows linked student, attendance, overall grade, and upcoming due items, Plus Quick Access to Attendance, Performance, Deadlines, Announcements, Schedule, Messages, and Reports. Alerts cover deadlines, grade releases, and school announcements.',
  },
  {
    id: 'p-8',
    audience: ['parent'],
    keywords: ['parent schedule', 'child schedule', 'timetable parent'],
    question: 'View child schedule',
    answer:
      'Open Schedule under the Parent sidebar to see your linked student’s weekly timetable (day, time, class, room, teacher).',
  },
  {
    id: 'p-9',
    audience: ['parent'],
    keywords: ['parent announcements', 'family announcements'],
    question: 'Parent announcements',
    answer:
      'Open Announcements to read school and classroom posts that affect your family, including lab changes and midterm reminders.',
  },
]

export const BOT_NAME = 'EduBot'
export const BOT_TAGLINE =
  'Ask about EduPortal — or the world beyond campus. Built by Raminder Jangao.'
