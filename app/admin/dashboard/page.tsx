"use client"

import {
  Users,
  BookOpen,
  Calendar,
  UserPlus,
  TrendingUp,
  Star,
  Clock,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { adminStats, sessions, resources } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  Tooltip,
} from "recharts"

const weeklyData = [
  { name: "Mon", sessions: 14, resources: 32 },
  { name: "Tue", sessions: 18, resources: 28 },
  { name: "Wed", sessions: 22, resources: 45 },
  { name: "Thu", sessions: 16, resources: 38 },
  { name: "Fri", sessions: 12, resources: 42 },
  { name: "Sat", sessions: 4, resources: 15 },
  { name: "Sun", sessions: 2, resources: 12 },
]

const monthlyEnrollment = [
  { month: "Sep", students: 180 },
  { month: "Oct", students: 320 },
  { month: "Nov", students: 480 },
  { month: "Dec", students: 620 },
  { month: "Jan", students: 890 },
  { month: "Feb", students: 1247 },
]

const statCards = [
  {
    title: "Total Students",
    value: adminStats.totalStudents.toLocaleString(),
    change: "+62 this month",
    trend: "up" as const,
    icon: Users,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Active Sessions",
    value: adminStats.activeSessionsThisWeek.toString(),
    change: "+12% from last week",
    trend: "up" as const,
    icon: Calendar,
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    title: "Resources Published",
    value: adminStats.resourcesPublished.toString(),
    change: "3 pending review",
    trend: "neutral" as const,
    icon: BookOpen,
    color: "bg-chart-2/10 text-chart-2",
  },
  {
    title: "Average Rating",
    value: adminStats.averageRating.toString(),
    change: "+0.2 from last month",
    trend: "up" as const,
    icon: Star,
    color: "bg-chart-3/10 text-chart-3",
  },
]

export default function AdminDashboard() {
  const recentSessions = sessions.slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Overview of platform activity and student well-being metrics.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {stat.trend === "up" && (
                    <ArrowUpRight className="h-4 w-4 text-primary" />
                  )}
                </div>
                <p className="mt-4 text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Charts */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Weekly Activity Chart */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="h-5 w-5 text-primary" />
                Weekly Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs fill-muted-foreground" />
                  <YAxis className="text-xs fill-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="sessions" fill="oklch(0.55 0.15 165)" radius={[4, 4, 0, 0]} name="Sessions" />
                  <Bar dataKey="resources" fill="oklch(0.75 0.1 80)" radius={[4, 4, 0, 0]} name="Resource Views" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Enrollment Trend */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-5 w-5 text-primary" />
                Student Enrollment Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyEnrollment}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs fill-muted-foreground" />
                  <YAxis className="text-xs fill-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="students"
                    stroke="oklch(0.55 0.15 165)"
                    strokeWidth={2}
                    dot={{ fill: "oklch(0.55 0.15 165)" }}
                    name="Students"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Side Panel */}
        <div className="flex flex-col gap-8">
          {/* Recent Sessions */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Clock className="h-5 w-5 text-primary" />
                Recent Sessions
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {recentSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {session.therapistName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(session.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      at {session.time}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={
                      session.status === "upcoming"
                        ? "bg-primary/10 text-primary"
                        : session.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                    }
                  >
                    {session.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-base">Platform Health</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Support Groups</span>
                <span className="font-semibold text-foreground">{adminStats.supportGroupsActive}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Sessions This Month</span>
                <span className="font-semibold text-foreground">{adminStats.completedSessionsThisMonth}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">New Students (Month)</span>
                <span className="font-semibold text-foreground">{adminStats.newStudentsThisMonth}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Pending Approvals</span>
                <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                  {adminStats.pendingApprovals}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
