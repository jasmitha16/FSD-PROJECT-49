"use client"

import { useState } from "react"
import {
  Search,
  Users,
  Plus,
  Edit2,
  Trash2,
  Calendar,
  UserCheck,
  UserX,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { supportGroups, type SupportGroup } from "@/lib/data"
import { toast } from "sonner"

const categoryColors: Record<string, string> = {
  Anxiety: "bg-amber-100 text-amber-800",
  Wellness: "bg-green-100 text-green-800",
  Community: "bg-cyan-100 text-cyan-800",
  Support: "bg-teal-100 text-teal-800",
  Academic: "bg-indigo-100 text-indigo-800",
}

export default function AdminGroupsPage() {
  const [search, setSearch] = useState("")
  const [editOpen, setEditOpen] = useState(false)
  const [editingGroup, setEditingGroup] = useState<SupportGroup | null>(null)

  const filtered = supportGroups.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.category.toLowerCase().includes(search.toLowerCase()) ||
      g.facilitator.toLowerCase().includes(search.toLowerCase())
  )

  const totalMembers = supportGroups.reduce((sum, g) => sum + g.memberCount, 0)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Support Groups</h1>
          <p className="mt-1 text-muted-foreground">
            Create and manage support groups for students.
          </p>
        </div>
        <Button
          className="gap-2"
          onClick={() => {
            setEditingGroup(null)
            setEditOpen(true)
          }}
        >
          <Plus className="h-4 w-4" />
          Create Group
        </Button>
      </div>

      {/* Summary */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{supportGroups.length}</p>
              <p className="text-sm text-muted-foreground">Active Groups</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
              <UserCheck className="h-5 w-5 text-green-800" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{totalMembers}</p>
              <p className="text-sm text-muted-foreground">Total Members</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20">
              <Calendar className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {supportGroups.filter((g) => new Date(g.nextMeeting) > new Date()).length}
              </p>
              <p className="text-sm text-muted-foreground">Upcoming Meetings</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search groups..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Groups Table */}
      <Card className="border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Group Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Facilitator</TableHead>
                <TableHead>Members</TableHead>
                <TableHead>Schedule</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((group) => (
                <TableRow key={group.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{group.name}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {group.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        categoryColors[group.category] ||
                        "bg-secondary text-secondary-foreground"
                      }
                    >
                      {group.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-foreground">
                    {group.facilitator}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{
                            width: `${(group.memberCount / group.maxMembers) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {group.memberCount}/{group.maxMembers}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {group.schedule}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          setEditingGroup(group)
                          setEditOpen(true)
                        }}
                      >
                        <Edit2 className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Group</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete &quot;{group.name}&quot;? All {group.memberCount} members will be removed.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() =>
                                toast.success(`"${group.name}" has been deleted.`)
                              }
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingGroup ? "Edit Support Group" : "Create New Support Group"}
            </DialogTitle>
            <DialogDescription>
              {editingGroup
                ? "Update the group details below."
                : "Set up a new support group for students."}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              toast.success(
                editingGroup
                  ? "Group updated successfully!"
                  : "Group created successfully!"
              )
              setEditOpen(false)
            }}
            className="flex flex-col gap-4 pt-2"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="groupName">Group Name</Label>
              <Input
                id="groupName"
                defaultValue={editingGroup?.name || ""}
                placeholder="e.g., Anxiety Support Circle"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="groupDesc">Description</Label>
              <Textarea
                id="groupDesc"
                defaultValue={editingGroup?.description || ""}
                placeholder="Describe what this group is about..."
                className="min-h-[80px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Category</Label>
                <Select defaultValue={editingGroup?.category}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Anxiety">Anxiety</SelectItem>
                    <SelectItem value="Wellness">Wellness</SelectItem>
                    <SelectItem value="Community">Community</SelectItem>
                    <SelectItem value="Support">Support</SelectItem>
                    <SelectItem value="Academic">Academic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="maxMembers">Max Members</Label>
                <Input
                  id="maxMembers"
                  type="number"
                  defaultValue={editingGroup?.maxMembers || 20}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Facilitator</Label>
              <Select defaultValue={editingGroup?.facilitator}>
                <SelectTrigger>
                  <SelectValue placeholder="Assign a facilitator" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dr. Sarah Chen">Dr. Sarah Chen</SelectItem>
                  <SelectItem value="Dr. Michael Torres">Dr. Michael Torres</SelectItem>
                  <SelectItem value="Dr. Amara Osei">Dr. Amara Osei</SelectItem>
                  <SelectItem value="Dr. James Whitfield">Dr. James Whitfield</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="schedule">Schedule</Label>
              <Input
                id="schedule"
                defaultValue={editingGroup?.schedule || ""}
                placeholder="e.g., Every Tuesday, 6:00 PM - 7:30 PM"
              />
            </div>
            <Button type="submit" className="w-full">
              {editingGroup ? "Save Changes" : "Create Group"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
