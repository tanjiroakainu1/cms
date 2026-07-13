import type { ReactNode } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export const CHART = {
  accent: '#0c6e72',
  accentSoft: '#5cb8bc',
  ink: '#0c1829',
  slate: '#4a5d73',
  mist: '#eef3f8',
  warn: '#c14f1f',
  ok: '#1f7a45',
  ocean: '#1a5f7a',
  gold: '#c4922a',
  violet: '#4a6fa5',
}

export function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section className="soft-card overflow-hidden">
      <div className="border-b border-line/80 bg-mist/35 px-3.5 py-3 sm:px-5">
        <h3 className="text-sm font-semibold text-ink sm:text-base">{title}</h3>
        {subtitle && (
          <p className="mt-0.5 text-xs text-slate sm:text-sm">{subtitle}</p>
        )}
      </div>
      <div className="px-2 py-4 sm:px-3 sm:py-5">{children}</div>
    </section>
  )
}

const tipStyle = {
  borderRadius: 12,
  border: '1px solid #d5deea',
  background: '#fff',
  fontSize: 12,
  boxShadow: '0 8px 24px rgba(12,24,41,0.08)',
}

export function RoleDonut({
  data,
}: {
  data: { name: string; value: number; color: string }[]
}) {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius="48%"
            outerRadius="72%"
            paddingAngle={3}
            stroke="#fff"
            strokeWidth={2}
          >
            {data.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={tipStyle} />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => (
              <span style={{ color: CHART.slate, fontSize: 12 }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SmoothArea({
  data,
  dataKey = 'value',
  color = CHART.accent,
}: {
  data: Record<string, string | number>[]
  dataKey?: string
  color?: string
}) {
  const id = `fill-${dataKey}-${color.replace('#', '')}`
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.45} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 6" stroke="#d5deea" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tipStyle} />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            fill={`url(#${id})`}
            animationDuration={900}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function DualBar({
  data,
  keys,
}: {
  data: Record<string, string | number>[]
  keys: { key: string; color: string; name: string }[]
}) {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 6" stroke="#d5deea" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tipStyle} />
          <Legend
            formatter={(value) => (
              <span style={{ color: CHART.slate, fontSize: 12 }}>{value}</span>
            )}
          />
          {keys.map((k) => (
            <Bar
              key={k.key}
              dataKey={k.key}
              name={k.name}
              fill={k.color}
              radius={[8, 8, 0, 0]}
              maxBarSize={36}
              animationDuration={800}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function MultiLine({
  data,
  series,
}: {
  data: Record<string, string | number>[]
  series: { key: string; color: string; name: string }[]
}) {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 6" stroke="#d5deea" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tipStyle} />
          <Legend
            formatter={(value) => (
              <span style={{ color: CHART.slate, fontSize: 12 }}>{value}</span>
            )}
          />
          {series.map((s) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name}
              stroke={s.color}
              strokeWidth={2.5}
              dot={{ r: 3, strokeWidth: 0, fill: s.color }}
              activeDot={{ r: 5 }}
              animationDuration={900}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SkillRadar({
  data,
}: {
  data: { subject: string; value: number; fullMark?: number }[]
}) {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#d5deea" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: CHART.slate, fontSize: 11 }}
          />
          <Radar
            name="Score"
            dataKey="value"
            stroke={CHART.accent}
            fill={CHART.accent}
            fillOpacity={0.28}
            strokeWidth={2}
          />
          <Tooltip contentStyle={tipStyle} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

/** Stacked gradient bars — tall “crazy” visual for comparisons */
export function PulseBars({
  data,
  dataKey = 'value',
}: {
  data: { label: string; value: number; color?: string }[]
  dataKey?: string
}) {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 6" stroke="#d5deea" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tipStyle} />
          <Bar
            dataKey={dataKey}
            radius={[10, 10, 4, 4]}
            maxBarSize={42}
            animationDuration={1100}
            animationBegin={120}
          >
            {data.map((d, i) => (
              <Cell
                key={d.label}
                fill={
                  d.color ??
                  [CHART.accent, CHART.ocean, CHART.gold, CHART.warn, CHART.violet][
                    i % 5
                  ]
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

/** Radial burst — dramatic ring chart for rates / scores */
export function RadialBurst({
  data,
}: {
  data: { name: string; value: number; fill: string }[]
}) {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="18%"
          outerRadius="90%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <RadialBar
            background={{ fill: CHART.mist }}
            dataKey="value"
            cornerRadius={8}
            animationDuration={1200}
          />
          <Legend
            iconSize={10}
            layout="horizontal"
            verticalAlign="bottom"
            formatter={(value) => (
              <span style={{ color: CHART.slate, fontSize: 12 }}>{value}</span>
            )}
          />
          <Tooltip contentStyle={tipStyle} />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  )
}

/** Area + bars + line in one frame */
export function WaveCompose({
  data,
  barKey,
  areaKey,
  lineKey,
}: {
  data: Record<string, string | number>[]
  barKey: { key: string; color: string; name: string }
  areaKey: { key: string; color: string; name: string }
  lineKey: { key: string; color: string; name: string }
}) {
  const fillId = `compose-${areaKey.key}`
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={areaKey.color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={areaKey.color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 6" stroke="#d5deea" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: CHART.slate, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tipStyle} />
          <Legend
            formatter={(value) => (
              <span style={{ color: CHART.slate, fontSize: 12 }}>{value}</span>
            )}
          />
          <Area
            type="monotone"
            dataKey={areaKey.key}
            name={areaKey.name}
            fill={`url(#${fillId})`}
            stroke={areaKey.color}
            strokeWidth={2}
            animationDuration={1000}
          />
          <Bar
            dataKey={barKey.key}
            name={barKey.name}
            fill={barKey.color}
            radius={[6, 6, 0, 0]}
            maxBarSize={28}
            animationDuration={900}
          />
          <Line
            type="monotone"
            dataKey={lineKey.key}
            name={lineKey.name}
            stroke={lineKey.color}
            strokeWidth={2.5}
            dot={{ r: 3, fill: lineKey.color, strokeWidth: 0 }}
            animationDuration={1100}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

/** Seeded analytics used across dashboards / reports */
export const chartData = {
  weeklyLogins: [
    { label: 'Mon', value: 420 },
    { label: 'Tue', value: 510 },
    { label: 'Wed', value: 480 },
    { label: 'Thu', value: 620 },
    { label: 'Fri', value: 590 },
    { label: 'Sat', value: 210 },
    { label: 'Sun', value: 160 },
  ],
  systemHealth: [
    { label: 'Week 1', attendance: 92, assignments: 78, quizzes: 71 },
    { label: 'Week 2', attendance: 94, assignments: 81, quizzes: 75 },
    { label: 'Week 3', attendance: 91, assignments: 85, quizzes: 79 },
    { label: 'Week 4', attendance: 95, assignments: 88, quizzes: 82 },
    { label: 'Week 5', attendance: 96, assignments: 90, quizzes: 86 },
    { label: 'Week 6', attendance: 94, assignments: 92, quizzes: 88 },
  ],
  classroomCapacity: [
    { label: 'Sci Lab', enrolled: 28, capacity: 30 },
    { label: 'Math', enrolled: 22, capacity: 35 },
    { label: 'Eng', enrolled: 34, capacity: 35 },
    { label: 'Arts', enrolled: 18, capacity: 28 },
    { label: 'Gym', enrolled: 40, capacity: 45 },
  ],
  teacherSubmission: [
    { label: 'Mon', submitted: 24, graded: 12 },
    { label: 'Tue', submitted: 18, graded: 20 },
    { label: 'Wed', submitted: 31, graded: 22 },
    { label: 'Thu', submitted: 27, graded: 29 },
    { label: 'Fri', submitted: 15, graded: 25 },
  ],
  teacherAttendanceMix: [
    { name: 'Present', value: 86, color: CHART.accent },
    { name: 'Late', value: 8, color: CHART.warn },
    { name: 'Absent', value: 6, color: CHART.ink },
  ],
  classAverages: [
    { label: 'Bio 101', score: 88 },
    { label: 'Lab', score: 91 },
    { label: 'Env Sci', score: 84 },
    { label: 'Quiz avg', score: 86 },
  ],
  studentTrend: [
    { label: 'Jan', grade: 82, attendance: 94 },
    { label: 'Feb', grade: 85, attendance: 95 },
    { label: 'Mar', grade: 87, attendance: 93 },
    { label: 'Apr', grade: 86, attendance: 96 },
    { label: 'May', grade: 89, attendance: 97 },
    { label: 'Jun', grade: 91, attendance: 96 },
  ],
  studentSubjects: [
    { subject: 'Biology', value: 90, fullMark: 100 },
    { subject: 'Lab', value: 92, fullMark: 100 },
    { subject: 'Env Sci', value: 85, fullMark: 100 },
    { subject: 'Quizzes', value: 88, fullMark: 100 },
    { subject: 'Homework', value: 91, fullMark: 100 },
  ],
  parentProgress: [
    { label: 'Wk1', overall: 84, biology: 86, lab: 88 },
    { label: 'Wk2', overall: 85, biology: 87, lab: 89 },
    { label: 'Wk3', overall: 87, biology: 88, lab: 90 },
    { label: 'Wk4', overall: 88, biology: 90, lab: 91 },
    { label: 'Wk5', overall: 89, biology: 91, lab: 92 },
  ],
  parentAttendance: [
    { name: 'Present', value: 42, color: CHART.accent },
    { name: 'Late', value: 2, color: CHART.warn },
    { name: 'Absent', value: 1, color: CHART.ink },
  ],
  performanceCompose: [
    { label: 'Wk1', score: 84, effort: 70, target: 85 },
    { label: 'Wk2', score: 86, effort: 74, target: 85 },
    { label: 'Wk3', score: 88, effort: 78, target: 86 },
    { label: 'Wk4', score: 89, effort: 82, target: 87 },
    { label: 'Wk5', score: 91, effort: 86, target: 88 },
    { label: 'Wk6', score: 92, effort: 90, target: 89 },
  ],
  attendanceWeekly: [
    { label: 'Mon', present: 5, late: 0, absent: 0 },
    { label: 'Tue', present: 4, late: 1, absent: 0 },
    { label: 'Wed', present: 5, late: 0, absent: 0 },
    { label: 'Thu', present: 4, late: 0, absent: 1 },
    { label: 'Fri', present: 5, late: 1, absent: 0 },
  ],
  attendanceByClass: [
    { label: 'Bio 101', present: 16, late: 1, absent: 0 },
    { label: 'Lab', present: 14, late: 1, absent: 0 },
    { label: 'Env Sci', present: 12, late: 0, absent: 1 },
  ],
  attendanceStreak: [
    { label: 'Wk1', value: 94 },
    { label: 'Wk2', value: 96 },
    { label: 'Wk3', value: 93 },
    { label: 'Wk4', value: 97 },
    { label: 'Wk5', value: 98 },
    { label: 'Wk6', value: 96 },
  ],
  gradeBands: [
    { name: 'A (90+)', value: 4, color: CHART.accent },
    { name: 'B (80–89)', value: 3, color: CHART.ocean },
    { name: 'C (75–79)', value: 1, color: CHART.gold },
  ],
  userGrowth: [
    { label: 'Jan', users: 12, active: 10 },
    { label: 'Feb', users: 18, active: 15 },
    { label: 'Mar', users: 24, active: 20 },
    { label: 'Apr', users: 31, active: 26 },
    { label: 'May', users: 38, active: 32 },
    { label: 'Jun', users: 45, active: 39 },
  ],
}
