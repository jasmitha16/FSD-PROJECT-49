"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  FileText,
  Play,
  BookOpen,
  Dumbbell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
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
import { resources, type Resource } from "@/lib/data"
import { toast } from "sonner"

const typeIconMap: Record<string, React.ElementType> = {
  article: FileText,
  video: Play,
  guide: BookOpen,
  exercise: Dumbbell,
}

const categoryColorMap: Record<string, string> = {
  anxiety: "bg-amber-100 text-amber-800",
  depression: "bg-blue-100 text-blue-800",
  stress: "bg-red-100 text-red-800",
  relationships: "bg-pink-100 text-pink-800",
  "self-care": "bg-green-100 text-green-800",
  academic: "bg-indigo-100 text-indigo-800",
}

export default function AdminResourcesPage() {
  const [search, setSearch] = useState("")
  const [editOpen, setEditOpen] = useState(false)
  const [editingResource, setEditingResource] = useState<Resource | null>(null)

  const filtered = resources.filter(
    (r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.category.includes(search.toLowerCase())
  )

  function handleEdit(resource: Resource) {
    setEditingResource(resource)
    setEditOpen(true)
  }

  function handleCreate() {
    setEditingResource(null)
    setEditOpen(true)
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    toast.success(editingResource ? "Resource updated successfully!" : "Resource created successfully!")
    setEditOpen(false)
  }

  function handleDelete(name: string) {
    toast.success(`"${name}" has been deleted.`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Resources</h1>
          <p className="mt-1 text-muted-foreground">
            Create, edit, and organize mental health resources for students.
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          Add Resource
        </Button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Resources Table */}
      <Card className="border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((resource) => {
                const TypeIcon = typeIconMap[resource.type] || FileText
                return (
                  <TableRow key={resource.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{resource.title}</p>
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                          {resource.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`capitalize ${categoryColorMap[resource.category] || "bg-secondary text-secondary-foreground"}`}>
                        {resource.category.replace("-", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <TypeIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="capitalize text-sm">{resource.type}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {resource.featured ? (
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          Featured
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">No</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleEdit(resource)}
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
                              <AlertDialogTitle>Delete Resource</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete &quot;{resource.title}&quot;? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(resource.title)}>
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit/Create Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingResource ? "Edit Resource" : "Create New Resource"}</DialogTitle>
            <DialogDescription>
              {editingResource
                ? "Update the resource details below."
                : "Fill in the details to create a new mental health resource."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="resTitle">Title</Label>
              <Input
                id="resTitle"
                defaultValue={editingResource?.title || ""}
                placeholder="Resource title"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="resDesc">Description</Label>
              <Textarea
                id="resDesc"
                defaultValue={editingResource?.description || ""}
                placeholder="Describe the resource..."
                className="min-h-[100px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Category</Label>
                <Select defaultValue={editingResource?.category}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="anxiety">Anxiety</SelectItem>
                    <SelectItem value="depression">Depression</SelectItem>
                    <SelectItem value="stress">Stress</SelectItem>
                    <SelectItem value="relationships">Relationships</SelectItem>
                    <SelectItem value="self-care">Self-Care</SelectItem>
                    <SelectItem value="academic">Academic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Type</Label>
                <Select defaultValue={editingResource?.type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="article">Article</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                    <SelectItem value="guide">Guide</SelectItem>
                    <SelectItem value="exercise">Exercise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
              <Label htmlFor="featured" className="text-sm">
                Mark as Featured
              </Label>
              <Switch id="featured" defaultChecked={editingResource?.featured} />
            </div>
            <Button type="submit" className="w-full">
              {editingResource ? "Save Changes" : "Create Resource"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
