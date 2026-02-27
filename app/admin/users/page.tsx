"use client"

import { useState } from "react"
import {
  Search,
  Users,
  UserCheck,
  UserX,
  Mail,
  Calendar,
  Filter,
  MoreHorizontal,
  Shield,
  GraduationCap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"

interface UserRecord {
  id: string
  name: string
  email: string
  avatar: string
  role: "student" | "admin" | "therapist"
  status: "active" | "inactive" | "suspended"
  joinDate: string
  sessionsCount: number
  lastActive: string
}

const users: UserRecord[] = [
  {
    id: "u1",
    name: "Jane Student",
    email: "jane@university.edu",
    avatar: "JS",
    role: "student",
    status: "active",
    joinDate: "2025-09-15",
    sessionsCount: 8,
    lastActive: "2026-02-26",
  },
  {
    id: "u2",
    name: "Alex M.",
    email: "alex.m@university.edu",
    avatar: "AM",
    role: "student",
    status: "active",
    joinDate: "2025-10-03",
    sessionsCount: 5,
    lastActive: "2026-02-25",
  },
  {
    id: "u3",
    name: "Jordan K.",
    email: "jordan.k@university.edu",
    avatar: "JK",
    role: "student",
    status: "active",
    joinDate: "2025-11-12",
    sessionsCount: 12,
    lastActive: "2026-02-24",
  },
  {
    id: "u4",
    name: "Sam R.",
    email: "sam.r@university.edu",
    avatar: "SR",
    role: "student",
    status: "active",
    joinDate: "2025-12-01",
    sessionsCount: 3,
    lastActive: "2026-02-23",
  },
  {
    id: "u5",
    name: "Taylor W.",
    email: "taylor.w@university.edu",
    avatar: "TW",
    role: "student",
    status: "inactive",
    joinDate: "2025-09-20",
    sessionsCount: 6,
    lastActive: "2026-01-15",
  },
  {
    id: "u6",
    name: "Maya L.",
    email: "maya.l@university.edu",
    avatar: "ML",
    role: "student",
    status: "active",
    joinDate: "2026-01-08",
    sessionsCount: 2,
    lastActive: "2026-02-26",
  },
  {
    id: "u7",
    name: "Chris D.",
    email: "chris.d@university.edu",
    avatar: "CD",
    role: "student",
    status: "suspended",
    joinDate: "2025-10-15",
    sessionsCount: 1,
    lastActive: "2026-02-10",
  },
  {
    id: "u8",
    name: "Dr. Sarah Chen",
    email: "s.chen@university.edu",
    avatar: "SC",
    role: "therapist",
    status: "active",
    joinDate: "2025-08-01",
    sessionsCount: 127,
    lastActive: "2026-02-26",
  },
  {
    id: "u9",
    name: "Dr. Michael Torres",
    email: "m.torres@university.edu",
    avatar: "MT",
    role: "therapist",
    status: "active",
    joinDate: "2025-08-01",
    sessionsCount: 95,
    lastActive: "2026-02-26",
  },
  {
    id: "u10",
    name: "Admin User",
    email: "admin@mindbridge.edu",
    avatar: "AD",
    role: "admin",
    status: "active",
    joinDate: "2025-07-01",
    sessionsCount: 0,
    lastActive: "2026-02-26",
  },
]

const roleConfig = {
  student: { icon: GraduationCap, className: "bg-primary/10 text-primary", label: "Student" },
  admin: { icon: Shield, className: "bg-amber-100 text-amber-800", label: "Admin" },
  therapist: { icon: UserCheck, className: "bg-green-100 text-green-800", label: "Therapist" },
}

const statusConfig = {
  active: { className: "bg-green-100 text-green-800", label: "Active" },
  inactive: { className: "bg-secondary text-secondary-foreground", label: "Inactive" },
  suspended: { className: "bg-red-100 text-red-800", label: "Suspended" },
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null)

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    const matchesRole = roleFilter === "all" || u.role === roleFilter
    const matchesStatus = statusFilter === "all" || u.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  const activeCount = users.filter((u) => u.status === "active").length
  const studentCount = users.filter((u) => u.role === "student").length
  const therapistCount = users.filter((u) => u.role === "therapist").length

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Manage Users</h1>
        <p className="mt-1 text-muted-foreground">
          View and manage all users on the platform.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-4">
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{users.length}</p>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
              <UserCheck className="h-5 w-5 text-green-800" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{activeCount}</p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
              <GraduationCap className="h-5 w-5 text-secondary-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{studentCount}</p>
              <p className="text-sm text-muted-foreground">Students</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20">
              <UserCheck className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{therapistCount}</p>
              <p className="text-sm text-muted-foreground">Therapists</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="student">Students</SelectItem>
              <SelectItem value="therapist">Therapists</SelectItem>
              <SelectItem value="admin">Admins</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Users Table */}
      <Card className="border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Sessions</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user) => {
                const role = roleConfig[user.role]
                const RoleIcon = role.icon
                const status = statusConfig[user.status]
                return (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-xs text-primary">
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={role.className}>
                        <RoleIcon className="mr-1 h-3 w-3" />
                        {role.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={status.className}>{status.label}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user.sessionsCount}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(user.joinDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(user.lastActive).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedUser(user)
                              setDetailOpen(true)
                            }}
                          >
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              toast.success(`Email sent to ${user.name}.`)
                            }
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            Send Message
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {user.status === "active" ? (
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onClick={() =>
                                toast.success(`${user.name} has been suspended.`)
                              }
                            >
                              <UserX className="mr-2 h-4 w-4" />
                              Suspend User
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              onClick={() =>
                                toast.success(`${user.name} has been reactivated.`)
                              }
                            >
                              <UserCheck className="mr-2 h-4 w-4" />
                              Reactivate
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                    No users match your search criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* User Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>User Profile</DialogTitle>
            <DialogDescription>Detailed user information and activity.</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="flex flex-col gap-5 pt-2">
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14">
                  <AvatarFallback className="bg-primary/10 text-lg text-primary">
                    {selectedUser.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {selectedUser.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge className={roleConfig[selectedUser.role].className}>
                      {roleConfig[selectedUser.role].label}
                    </Badge>
                    <Badge className={statusConfig[selectedUser.status].className}>
                      {statusConfig[selectedUser.status].label}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 rounded-lg bg-secondary/50 p-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">
                    {selectedUser.sessionsCount}
                  </p>
                  <p className="text-xs text-muted-foreground">Sessions</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">
                    {Math.floor(
                      (new Date().getTime() -
                        new Date(selectedUser.joinDate).getTime()) /
                        (1000 * 60 * 60 * 24)
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">Days Active</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">
                    {new Date(selectedUser.lastActive).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-muted-foreground">Last Active</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Member Since</span>
                  <span className="text-sm font-medium text-foreground">
                    {new Date(selectedUser.joinDate).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Role</span>
                  <span className="text-sm font-medium capitalize text-foreground">
                    {selectedUser.role}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Email</span>
                  <span className="text-sm font-medium text-foreground">
                    {selectedUser.email}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={() => {
                    toast.success(`Email sent to ${selectedUser.name}.`)
                    setDetailOpen(false)
                  }}
                >
                  <Mail className="h-4 w-4" />
                  Send Message
                </Button>
                {selectedUser.status === "active" ? (
                  <Button
                    variant="destructive"
                    className="gap-2"
                    onClick={() => {
                      toast.success(`${selectedUser.name} has been suspended.`)
                      setDetailOpen(false)
                    }}
                  >
                    <UserX className="h-4 w-4" />
                    Suspend
                  </Button>
                ) : (
                  <Button
                    className="gap-2"
                    onClick={() => {
                      toast.success(`${selectedUser.name} has been reactivated.`)
                      setDetailOpen(false)
                    }}
                  >
                    <UserCheck className="h-4 w-4" />
                    Reactivate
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
