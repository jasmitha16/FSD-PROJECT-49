"use client"

import Link from "next/link"
import {
  BookOpen,
  Calendar,
  Users,
  MessageCircle,
  ArrowRight,
  TrendingUp,
  Clock,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { resources, sessions, supportGroups } from "@/lib/data"

const quickActions = [
  {
    href: "/student/resources",
    icon: BookOpen,
    label: "Browse Resources",
    description: "Self-help articles and guides",
    color: "bg-primary/10 text-primary",
  },
  {
    href: "/student/sessions",
    icon: Calendar,
    label: "Book a Session",
    description: "Schedule therapy",
    color: "bg-accent/20 text-accent-foreground",
  },
  {
    href: "/student/groups",
    icon: Users,
    label: "Support Groups",
    description: "Join a peer group",
    color: "bg-chart-2/10 text-chart-2",
  },
  {
    href: "/student/forum",
    icon: MessageCircle,
    label: "Community Forum",
    description: "Connect with peers",
    color: "bg-chart-4/10 text-chart-4",
  },
]

export default function StudentDashboard() {
  const upcomingSessions = sessions.filter((s) => s.status === "upcoming")
  const featuredResources = resources.filter((r) => r.featured).slice(0, 3)
  const joinedGroups = supportGroups.filter((g) => g.isJoined)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Welcome back, Jane</h1>
        <p className="mt-1 text-muted-foreground">
          {"Here's an overview of your mental health journey."}
        </p>
      </div>

      {/* Mood Check-in Banner */}
      <Card className="mb-8 border-primary/20 bg-primary/5">
        <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">How are you feeling today?</h3>
              <p className="text-sm text-muted-foreground">
                A daily check-in helps track your well-being over time.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {["Great", "Good", "Okay", "Low"].map((mood) => (
              <Button key={mood} variant="outline" size="sm" className="bg-card">
                {mood}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Link key={action.href} href={action.href}>
              <Card className="h-full border-border transition-all hover:border-primary/30 hover:shadow-md">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${action.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-foreground">{action.label}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Upcoming Sessions */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Upcoming Sessions</h2>
            <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
              <Link href="/student/sessions">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          {upcomingSessions.length > 0 ? (
            <div className="flex flex-col gap-3">
              {upcomingSessions.map((session) => (
                <Card key={session.id} className="border-border">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{session.therapistName}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {new Date(session.date).toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })}{" "}
                          at {session.time}
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {session.type}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-border">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">No upcoming sessions</p>
                <Button className="mt-4" asChild>
                  <Link href="/student/sessions">Schedule a Session</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Wellness Progress */}
        <div>
          <h2 className="mb-4 text-xl font-semibold text-foreground">Wellness Progress</h2>
          <Card className="border-border">
            <CardContent className="flex flex-col gap-5 p-6">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Weekly Check-ins</span>
                  <span className="font-medium text-foreground">5/7</span>
                </div>
                <Progress value={71} className="h-2" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Resources Read</span>
                  <span className="font-medium text-foreground">8/12</span>
                </div>
                <Progress value={67} className="h-2" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sessions Attended</span>
                  <span className="font-medium text-foreground">3/4</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-3">
                <TrendingUp className="h-5 w-5 text-primary" />
                <p className="text-sm text-foreground">
                  Your wellness score improved by <span className="font-semibold text-primary">12%</span> this month.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Featured Resources */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Featured Resources</h2>
          <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
            <Link href="/student/resources">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featuredResources.map((resource) => (
            <Card key={resource.id} className="border-border transition-all hover:shadow-md">
              <CardContent className="p-6">
                <Badge variant="secondary" className="mb-3 capitalize">
                  {resource.category}
                </Badge>
                <h3 className="font-semibold text-foreground">{resource.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {resource.description}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">{resource.readTime}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* My Support Groups */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">My Support Groups</h2>
          <Button variant="ghost" size="sm" className="gap-1 text-primary" asChild>
            <Link href="/student/groups">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {joinedGroups.map((group) => (
            <Card key={group.id} className="border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{group.name}</CardTitle>
                  <Badge variant="secondary">{group.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{group.schedule}</p>
                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {group.memberCount} members
                  </span>
                  <span>Next: {new Date(group.nextMeeting).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
