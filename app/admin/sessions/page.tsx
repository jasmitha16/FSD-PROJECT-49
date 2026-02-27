"use client"

import { useState } from "react"
import {
  Search,
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Filter,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { sessions, therapists } from "@/lib/data"
import { toast } from "sonner"

const allSessions = [
  ...sessions,
  {
    id: "s5",
    therapistId: "t2",
    therapistName: "Dr. Michael Torres",
    date: "2026-03-05",
    time: "11:00 AM",
    status: "upcoming" as const,
    type: "individual" as const,
    studentName: "Alex M.",
    studentEmail: "alex.m@university.edu",
  },
  {
    id: "s6",
    therapistId: "t3",
    therapistName: "Dr. Amara Osei",
    date: "2026-02-18",
    time: "1:00 PM",
    status: "completed" as const,
    type: "group" as const,
    studentName: "Group Session",
    studentEmail: "N/A",
  },
  {
    id: "s7",
    therapistId: "t4",
    therapistName: "Dr. James Whitfield",
    date: "2026-02-25",
    time: "3:00 PM",
    status: "cancelled" as const,
    type: "individual" as const,
    studentName: "Taylor W.",
    studentEmail: "taylor.w@university.edu",
  },
  {
    id: "s8",
    therapistId: "t1",
    therapistName: "Dr. Sarah Chen",
    date: "2026-03-08",
    time: "2:00 PM",
    status: "upcoming" as const,
    type: "individual" as const,
    studentName: "Jordan K.",
    studentEmail: "jordan.k@university.edu",
  },
].map((s, i) => ({
  ...s,
  studentName: (s as Record<string, unknown>).studentName as string || ["Jane Student", "Sam R.", "Maya L.", "Chris D."][i % 4],
  studentEmail: (s as Record<string, unknown>).studentEmail as string || ["jane@university.edu", "sam.r@university.edu", "maya.l@university.edu", "chris.d@university.edu"][i % 4],
}))

const statusConfig = {
  upcoming: {
    icon: Clock,
    className: "bg-primary/10 text-primary",
    label: "Upcoming",
  },
  completed: {
    icon: CheckCircle2,
    className: "bg-green-100 text-green-800",
    label: "Completed",
  },
  cancelled: {
    icon: XCircle,
    className: "bg-red-100 text-red-800",
    label: "Cancelled",
  },
}

export default function AdminSessionsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedSession, setSelectedSession] = useState<typeof allSessions[0] | null>(null)

  const filtered = allSessions.filter((s) => {
    const matchesSearch =
      s.therapistName.toLowerCase().includes(search.toLowerCase()) ||
      s.studentName.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || s.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const upcomingCount = allSessions.filter((s) => s.status === "upcoming").length
  const completedCount = allSessions.filter((s) => s.status === "completed").length
  const cancelledCount = allSessions.filter((s) => s.status === "cancelled").length

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Manage Sessions</h1>
        <p className="mt-1 text-muted-foreground">
          View, monitor, and manage all counseling sessions across the platform.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{upcomingCount}</p>
              <p className="text-sm text-muted-foreground">Upcoming Sessions</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
              <CheckCircle2 className="h-5 w-5 text-green-800" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedCount}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100">
              <XCircle className="h-5 w-5 text-red-800" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{cancelledCount}</p>
              <p className="text-sm text-muted-foreground">Cancelled</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by therapist or student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="upcoming">Upcoming</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Sessions Table */}
      <Card className="border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Therapist</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((session) => {
                const config = statusConfig[session.status]
                const StatusIcon = config.icon
                return (
                  <TableRow key={session.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{session.studentName}</p>
                        <p className="text-xs text-muted-foreground">{session.studentEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">{session.therapistName}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm">
                          {new Date(session.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        <span className="text-xs text-muted-foreground">{session.time}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        {session.type === "group" ? (
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground">Group</Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground">Individual</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={config.className}>
                        <StatusIcon className="mr-1 h-3 w-3" />
                        {config.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedSession(session)
                          setDetailOpen(true)
                        }}
                      >
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                    No sessions match your search criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Session Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Session Details</DialogTitle>
            <DialogDescription>
              View and manage this counseling session.
            </DialogDescription>
          </DialogHeader>
          {selectedSession && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground">Student</span>
                  <span className="text-sm font-medium text-foreground">{selectedSession.studentName}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground">Therapist</span>
                  <span className="text-sm font-medium text-foreground">{selectedSession.therapistName}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground">Date</span>
                  <span className="text-sm text-foreground">
                    {new Date(selectedSession.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground">Time</span>
                  <span className="text-sm text-foreground">{selectedSession.time}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground">Type</span>
                  <span className="text-sm capitalize text-foreground">{selectedSession.type}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground">Status</span>
                  <Badge className={`w-fit ${statusConfig[selectedSession.status].className}`}>
                    {statusConfig[selectedSession.status].label}
                  </Badge>
                </div>
              </div>
              {selectedSession.notes && (
                <div className="flex flex-col gap-1 rounded-lg bg-secondary/50 p-3">
                  <span className="text-xs font-medium text-muted-foreground">Session Notes</span>
                  <p className="text-sm text-foreground">{selectedSession.notes}</p>
                </div>
              )}
              <div className="flex gap-2 pt-2">
                {selectedSession.status === "upcoming" && (
                  <>
                    <Button
                      className="flex-1 gap-2"
                      onClick={() => {
                        toast.success("Virtual session link sent to student.")
                        setDetailOpen(false)
                      }}
                    >
                      <Video className="h-4 w-4" />
                      Send Meeting Link
                    </Button>
                    <Button
                      variant="destructive"
                      className="gap-2"
                      onClick={() => {
                        toast.success("Session has been cancelled.")
                        setDetailOpen(false)
                      }}
                    >
                      Cancel Session
                    </Button>
                  </>
                )}
                {selectedSession.status === "completed" && (
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      toast.success("Session report downloaded.")
                      setDetailOpen(false)
                    }}
                  >
                    Download Report
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
