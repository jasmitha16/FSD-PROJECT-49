"use client"

import { useState } from "react"
import {
  MessageCircle,
  ThumbsUp,
  Search,
  Plus,
  ArrowLeft,
  Send,
  Shield,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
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
import { forumPosts, forumReplies, type ForumPost } from "@/lib/data"
import { toast } from "sonner"

const forumCategories = ["All", "Anxiety", "Depression", "Wellness", "Academic", "Support", "Self-Care"]

const categoryColorMap: Record<string, string> = {
  Anxiety: "bg-amber-100 text-amber-800",
  Depression: "bg-blue-100 text-blue-800",
  Wellness: "bg-green-100 text-green-800",
  Academic: "bg-indigo-100 text-indigo-800",
  Support: "bg-teal-100 text-teal-800",
  "Self-Care": "bg-emerald-100 text-emerald-800",
}

export default function ForumPage() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null)
  const [newPostOpen, setNewPostOpen] = useState(false)
  const [replyText, setReplyText] = useState("")

  const filteredPosts = forumPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const postReplies = selectedPost
    ? forumReplies.filter((r) => r.postId === selectedPost.id)
    : []

  function handleSubmitReply() {
    if (replyText.trim()) {
      toast.success("Reply posted successfully!")
      setReplyText("")
    }
  }

  function handleNewPost(e: React.FormEvent) {
    e.preventDefault()
    toast.success("Post created successfully!")
    setNewPostOpen(false)
  }

  // Post Detail View
  if (selectedPost) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
        <Button
          variant="ghost"
          className="mb-6 gap-2"
          onClick={() => setSelectedPost(null)}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Forum
        </Button>

        {/* Post */}
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className={selectedPost.isAnonymous ? "bg-muted" : "bg-primary/10 text-primary"}>
                    {selectedPost.authorAvatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">
                    {selectedPost.isAnonymous ? "Anonymous" : selectedPost.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(selectedPost.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <Badge className={categoryColorMap[selectedPost.category] || "bg-secondary text-secondary-foreground"}>
                {selectedPost.category}
              </Badge>
            </div>
            <h1 className="text-xl font-bold text-foreground">{selectedPost.title}</h1>
            <p className="mt-4 whitespace-pre-wrap leading-relaxed text-foreground">
              {selectedPost.content}
            </p>
            <div className="mt-6 flex items-center gap-4 border-t border-border pt-4">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                <ThumbsUp className="h-4 w-4" />
                {selectedPost.likes}
              </Button>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <MessageCircle className="h-4 w-4" />
                {postReplies.length} replies
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Replies */}
        <div className="mt-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">
            Replies ({postReplies.length})
          </h3>
          <div className="flex flex-col gap-4">
            {postReplies.map((reply) => (
              <Card key={reply.id} className="border-border">
                <CardContent className="p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className={reply.isAnonymous ? "bg-muted text-xs" : "bg-primary/10 text-xs text-primary"}>
                        {reply.authorAvatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {reply.isAnonymous ? "Anonymous" : reply.author}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(reply.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">{reply.content}</p>
                  <Button variant="ghost" size="sm" className="mt-2 gap-1 text-xs text-muted-foreground">
                    <ThumbsUp className="h-3 w-3" />
                    {reply.likes}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Reply Input */}
          <Card className="mt-6 border-border">
            <CardContent className="p-4">
              <Textarea
                placeholder="Share your thoughts or words of support..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="mb-3 min-h-[100px]"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  <span>Posting as Jane S.</span>
                </div>
                <Button onClick={handleSubmitReply} className="gap-2" disabled={!replyText.trim()}>
                  <Send className="h-4 w-4" />
                  Reply
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Forum List View
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Community Forum</h1>
          <p className="mt-1 text-muted-foreground">
            A safe space to share, ask questions, and support each other.
          </p>
        </div>
        <Button className="gap-2" onClick={() => setNewPostOpen(true)}>
          <Plus className="h-4 w-4" />
          New Post
        </Button>
      </div>

      {/* Community Guidelines Banner */}
      <Card className="mb-6 border-primary/20 bg-primary/5">
        <CardContent className="flex items-center gap-3 p-4">
          <Shield className="h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-foreground">
            This is a moderated, supportive community. Please be respectful and kind. If you or someone you know is in crisis, call 988.
          </p>
        </CardContent>
      </Card>

      {/* Search & Filter */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
        <TabsList className="h-auto flex-wrap">
          {forumCategories.map((cat) => (
            <TabsTrigger key={cat} value={cat}>
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Posts */}
      <div className="flex flex-col gap-4">
        {filteredPosts.map((post) => (
          <Card
            key={post.id}
            className="cursor-pointer border-border transition-all hover:border-primary/30 hover:shadow-md"
            onClick={() => setSelectedPost(post)}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="hidden h-10 w-10 sm:flex">
                  <AvatarFallback className={post.isAnonymous ? "bg-muted" : "bg-primary/10 text-primary"}>
                    {post.authorAvatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{post.title}</h3>
                      <p className="text-xs text-muted-foreground">
                        by {post.isAnonymous ? "Anonymous" : post.author} ·{" "}
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <Badge className={`shrink-0 ${categoryColorMap[post.category] || "bg-secondary text-secondary-foreground"}`}>
                      {post.category}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {post.content}
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <ThumbsUp className="h-3.5 w-3.5" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {post.replies} replies
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="py-16 text-center">
          <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium text-foreground">No posts found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different search or category, or create the first post!
          </p>
        </div>
      )}

      {/* New Post Dialog */}
      <Dialog open={newPostOpen} onOpenChange={setNewPostOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Post</DialogTitle>
            <DialogDescription>
              Share your thoughts, ask a question, or start a discussion.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleNewPost} className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="postTitle">Title</Label>
              <Input id="postTitle" placeholder="Give your post a descriptive title" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="postCategory">Category</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {forumCategories.filter((c) => c !== "All").map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="postContent">Content</Label>
              <Textarea
                id="postContent"
                placeholder="Share your thoughts..."
                className="min-h-[150px]"
              />
            </div>
            <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="anonymous" className="text-sm text-muted-foreground">
                  Post anonymously
                </Label>
              </div>
              <Switch id="anonymous" />
            </div>
            <Button type="submit" className="w-full">
              Publish Post
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
