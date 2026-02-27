"use client"

import { useState } from "react"
import { Search, BookOpen, Play, FileText, Dumbbell, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { resources, type Resource } from "@/lib/data"

const categories = ["all", "anxiety", "depression", "stress", "relationships", "self-care", "academic"]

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

export default function ResourcesPage() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null)

  const filtered = resources.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = selectedCategory === "all" || r.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Mental Health Resources</h1>
        <p className="mt-1 text-muted-foreground">
          Explore our curated library of articles, guides, videos, and exercises.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2 sm:hidden">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
        <TabsList className="h-auto flex-wrap">
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat} className="capitalize">
              {cat === "all" ? "All Topics" : cat.replace("-", " ")}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Results Count */}
      <p className="mb-4 text-sm text-muted-foreground">
        {filtered.length} resource{filtered.length !== 1 && "s"} found
      </p>

      {/* Resource Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((resource) => {
          const TypeIcon = typeIconMap[resource.type] || FileText
          return (
            <Card
              key={resource.id}
              className="cursor-pointer border-border transition-all hover:border-primary/30 hover:shadow-md"
              onClick={() => setSelectedResource(resource)}
            >
              <CardContent className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <Badge className={`capitalize ${categoryColorMap[resource.category] || "bg-secondary text-secondary-foreground"}`}>
                    {resource.category.replace("-", " ")}
                  </Badge>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
                    <TypeIcon className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground">{resource.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {resource.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{resource.readTime}</span>
                  {resource.featured && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                      Featured
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-16 text-center">
          <BookOpen className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium text-foreground">No resources found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or category filter.
          </p>
        </div>
      )}

      {/* Resource Detail Dialog */}
      <Dialog open={!!selectedResource} onOpenChange={() => setSelectedResource(null)}>
        <DialogContent className="max-w-lg">
          {selectedResource && (
            <>
              <DialogHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge className={`capitalize ${categoryColorMap[selectedResource.category] || "bg-secondary text-secondary-foreground"}`}>
                    {selectedResource.category.replace("-", " ")}
                  </Badge>
                  <Badge variant="outline" className="capitalize">{selectedResource.type}</Badge>
                </div>
                <DialogTitle>{selectedResource.title}</DialogTitle>
                <DialogDescription>{selectedResource.readTime}</DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <p className="leading-relaxed text-foreground">{selectedResource.description}</p>
                <div className="mt-6 rounded-lg bg-secondary/50 p-4">
                  <p className="text-sm text-muted-foreground">
                    This resource is part of our curated mental health library. Content is reviewed
                    by licensed therapists and updated regularly to ensure accuracy and relevance.
                  </p>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button className="flex-1">
                    {selectedResource.type === "video" ? "Watch Now" : "Read Now"}
                  </Button>
                  <Button variant="outline">Save for Later</Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
