"use client"

import { useState } from "react"
import {
  Calendar,
  Clock,
  Star,
  Video,
  ChevronRight,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { therapists, sessions, type Therapist } from "@/lib/data"
import { toast } from "sonner"

export default function SessionsPage() {
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)

  const upcomingSessions = sessions.filter((s) => s.status === "upcoming")
  const pastSessions = sessions.filter((s) => s.status === "completed" || s.status === "cancelled")

  function handleBook() {
    toast.success("Session booked successfully! You will receive a confirmation email.")
    setBookingOpen(false)
    setSelectedTherapist(null)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Therapy Sessions</h1>
        <p className="mt-1 text-muted-foreground">
          Schedule and manage your counseling sessions with our licensed therapists.
        </p>
      </div>

      <Tabs defaultValue="therapists" className="w-full">
        <TabsList className="mb-8">
          <TabsTrigger value="therapists">Find a Therapist</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming ({upcomingSessions.length})</TabsTrigger>
          <TabsTrigger value="history">History ({pastSessions.length})</TabsTrigger>
        </TabsList>

        {/* Therapists Tab */}
        <TabsContent value="therapists">
          <div className="grid gap-6 md:grid-cols-2">
            {therapists.map((therapist) => (
              <Card key={therapist.id} className="border-border transition-all hover:shadow-md">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary/10 text-lg text-primary">
                        {therapist.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground">{therapist.name}</h3>
                      <p className="text-sm text-muted-foreground">{therapist.title}</p>
                      <div className="mt-2 flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm font-medium text-foreground">{therapist.rating}</span>
                        <span className="text-sm text-muted-foreground">({therapist.reviewCount} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {therapist.bio}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {therapist.specializations.map((spec) => (
                      <Badge key={spec} variant="secondary">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 border-t border-border pt-4">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">AVAILABILITY</p>
                    <div className="flex flex-wrap gap-2">
                      {therapist.availability.map((slot) => (
                        <Badge key={slot} variant="outline" className="text-xs">
                          {slot}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button
                    className="mt-4 w-full gap-2"
                    onClick={() => {
                      setSelectedTherapist(therapist)
                      setBookingOpen(true)
                    }}
                  >
                    <Video className="h-4 w-4" />
                    Book Session
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Upcoming Tab */}
        <TabsContent value="upcoming">
          {upcomingSessions.length > 0 ? (
            <div className="flex flex-col gap-4">
              {upcomingSessions.map((session) => (
                <Card key={session.id} className="border-border">
                  <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Video className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{session.therapistName}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(session.date).toLocaleDateString("en-US", {
                              weekday: "long",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {session.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="gap-2">
                        <Video className="h-4 w-4" />
                        Join Session
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive hover:text-destructive"
                        onClick={() => toast.info("Session cancellation requested.")}
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-border">
              <CardContent className="p-12 text-center">
                <Calendar className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <h3 className="mt-4 text-lg font-medium text-foreground">No upcoming sessions</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Browse our therapists to schedule your next session.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history">
          <div className="flex flex-col gap-4">
            {pastSessions.map((session) => (
              <Card key={session.id} className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        session.status === "completed" ? "bg-primary/10" : "bg-destructive/10"
                      }`}>
                        {session.status === "completed" ? (
                          <CheckCircle className="h-5 w-5 text-primary" />
                        ) : (
                          <XCircle className="h-5 w-5 text-destructive" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{session.therapistName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(session.date).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}{" "}
                          at {session.time}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={session.status === "completed" ? "secondary" : "destructive"}
                      className={session.status === "completed" ? "bg-primary/10 text-primary" : ""}
                    >
                      {session.status}
                    </Badge>
                  </div>
                  {session.notes && (
                    <div className="mt-4 rounded-lg bg-secondary/50 p-3">
                      <p className="text-xs font-medium text-muted-foreground">SESSION NOTES</p>
                      <p className="mt-1 text-sm text-foreground">{session.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Booking Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Book a Session</DialogTitle>
            <DialogDescription>
              {selectedTherapist
                ? `Schedule a virtual session with ${selectedTherapist.name}`
                : "Select a time for your session"}
            </DialogDescription>
          </DialogHeader>
          {selectedTherapist && (
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {selectedTherapist.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{selectedTherapist.name}</p>
                  <p className="text-xs text-muted-foreground">{selectedTherapist.title}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Select Date</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2026-03-03">Monday, March 3</SelectItem>
                    <SelectItem value="2026-03-05">Wednesday, March 5</SelectItem>
                    <SelectItem value="2026-03-07">Friday, March 7</SelectItem>
                    <SelectItem value="2026-03-10">Monday, March 10</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Select Time</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                    <SelectItem value="1:00">1:00 PM</SelectItem>
                    <SelectItem value="2:00">2:00 PM</SelectItem>
                    <SelectItem value="3:00">3:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Session Type</Label>
                <Select defaultValue="individual">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Individual (50 min)</SelectItem>
                    <SelectItem value="initial">Initial Consultation (30 min)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Notes for therapist (optional)</Label>
                <Textarea placeholder="Anything you'd like your therapist to know beforehand..." />
              </div>
              <Button onClick={handleBook} className="mt-2 w-full">
                Confirm Booking
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
