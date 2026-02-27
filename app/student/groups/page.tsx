"use client"

import { useState } from "react"
import { Users, Calendar, Clock, UserPlus, UserMinus, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { supportGroups, type SupportGroup } from "@/lib/data"
import { toast } from "sonner"

const categoryColors: Record<string, string> = {
  Anxiety: "bg-amber-100 text-amber-800",
  Wellness: "bg-green-100 text-green-800",
  Community: "bg-cyan-100 text-cyan-800",
  Support: "bg-teal-100 text-teal-800",
  Academic: "bg-indigo-100 text-indigo-800",
}

export default function SupportGroupsPage() {
  const [groups, setGroups] = useState<SupportGroup[]>(supportGroups)
  const [selectedGroup, setSelectedGroup] = useState<SupportGroup | null>(null)

  function handleToggleJoin(groupId: string) {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              isJoined: !g.isJoined,
              memberCount: g.isJoined ? g.memberCount - 1 : g.memberCount + 1,
            }
          : g
      )
    )
    const group = groups.find((g) => g.id === groupId)
    if (group?.isJoined) {
      toast.info(`You left ${group.name}`)
    } else {
      toast.success(`You joined ${group?.name}!`)
    }
  }

  const joinedGroups = groups.filter((g) => g.isJoined)
  const availableGroups = groups.filter((g) => !g.isJoined)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Support Groups</h1>
        <p className="mt-1 text-muted-foreground">
          Connect with peers who understand. Join facilitated group sessions in a safe, supportive environment.
        </p>
      </div>

      {/* My Groups */}
      {joinedGroups.length > 0 && (
        <div className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-foreground">My Groups</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {joinedGroups.map((group) => (
              <Card
                key={group.id}
                className="border-primary/20 bg-primary/5 transition-all hover:shadow-md"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{group.name}</CardTitle>
                    <Badge className={categoryColors[group.category] || "bg-secondary text-secondary-foreground"}>
                      {group.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{group.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>
                        Next meeting:{" "}
                        {new Date(group.nextMeeting).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>
                        {group.memberCount}/{group.maxMembers} members
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => setSelectedGroup(group)}
                    >
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1 text-destructive hover:text-destructive"
                      onClick={() => handleToggleJoin(group.id)}
                    >
                      <UserMinus className="h-4 w-4" />
                      Leave
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Available Groups */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          {joinedGroups.length > 0 ? "Discover More Groups" : "Available Groups"}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {availableGroups.map((group) => (
            <Card
              key={group.id}
              className="border-border transition-all hover:border-primary/30 hover:shadow-md"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge className={categoryColors[group.category] || "bg-secondary text-secondary-foreground"}>
                    {group.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {group.memberCount}/{group.maxMembers}
                  </span>
                </div>
                <CardTitle className="text-base">{group.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {group.description}
                </p>
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Capacity</span>
                    <span>{Math.round((group.memberCount / group.maxMembers) * 100)}%</span>
                  </div>
                  <Progress
                    value={(group.memberCount / group.maxMembers) * 100}
                    className="h-1.5"
                  />
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  <p>{group.schedule}</p>
                  <p className="mt-1">Facilitator: {group.facilitator}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 gap-1"
                    onClick={() => handleToggleJoin(group.id)}
                    disabled={group.memberCount >= group.maxMembers}
                  >
                    <UserPlus className="h-4 w-4" />
                    {group.memberCount >= group.maxMembers ? "Full" : "Join Group"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedGroup(group)}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Group Detail Dialog */}
      <Dialog open={!!selectedGroup} onOpenChange={() => setSelectedGroup(null)}>
        <DialogContent className="max-w-lg">
          {selectedGroup && (
            <>
              <DialogHeader>
                <div className="mb-2">
                  <Badge className={categoryColors[selectedGroup.category] || "bg-secondary text-secondary-foreground"}>
                    {selectedGroup.category}
                  </Badge>
                </div>
                <DialogTitle>{selectedGroup.name}</DialogTitle>
                <DialogDescription>
                  Facilitated by {selectedGroup.facilitator}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4 pt-2">
                <p className="leading-relaxed text-foreground">
                  {selectedGroup.description}
                </p>
                <div className="rounded-lg bg-secondary/50 p-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">{selectedGroup.schedule}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">
                        Next:{" "}
                        {new Date(selectedGroup.nextMeeting).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">
                        {selectedGroup.memberCount} of {selectedGroup.maxMembers} members
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-medium text-foreground">Group Guidelines</h4>
                  <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                    <li>Respect confidentiality of all members</li>
                    <li>Practice active listening</li>
                    <li>Share only what you feel comfortable with</li>
                    <li>Be supportive and non-judgmental</li>
                  </ul>
                </div>
                <Button
                  onClick={() => {
                    handleToggleJoin(selectedGroup.id)
                    setSelectedGroup(null)
                  }}
                  className="w-full"
                >
                  {selectedGroup.isJoined ? "Leave Group" : "Join Group"}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
