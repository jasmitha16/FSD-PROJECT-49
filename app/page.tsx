"use client"

import Link from "next/link"
import {
  BookOpen,
  Calendar,
  Users,
  MessageCircle,
  Shield,
  ArrowRight,
  Heart,
  Brain,
  Sparkles,
  Phone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const features = [
  {
    icon: BookOpen,
    title: "Self-Help Resources",
    description:
      "Access a curated library of articles, guides, videos, and exercises covering anxiety, depression, stress management, and more.",
  },
  {
    icon: Calendar,
    title: "Virtual Therapy Sessions",
    description:
      "Schedule confidential one-on-one sessions with licensed therapists who specialize in student mental health.",
  },
  {
    icon: Users,
    title: "Support Groups",
    description:
      "Join facilitated group sessions to connect with peers facing similar challenges in a safe, supportive environment.",
  },
  {
    icon: MessageCircle,
    title: "Peer Support Forum",
    description:
      "Share experiences, ask questions, and support fellow students in our moderated community forum.",
  },
  {
    icon: Shield,
    title: "Private & Confidential",
    description:
      "Your privacy is our priority. All sessions and conversations are protected with end-to-end encryption.",
  },
  {
    icon: Brain,
    title: "Wellness Tracking",
    description:
      "Monitor your mental health journey with mood tracking, progress reports, and personalized recommendations.",
  },
]

const stats = [
  { value: "1,200+", label: "Students Supported" },
  { value: "4.8/5", label: "Average Rating" },
  { value: "50+", label: "Resources Available" },
  { value: "24/7", label: "Crisis Support" },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar variant="public" />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Supporting Student Well-Being
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              Your mental health matters. We are here to help.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              MindBridge connects students with professional counseling, self-help resources,
              and a supportive community. Take the first step toward a healthier, happier you.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="gap-2 px-8" asChild>
                <Link href="/register">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 px-8" asChild>
                <Link href="/login">
                  Sign In
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Everything you need for mental wellness
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Comprehensive tools and resources designed specifically for the unique challenges
            students face.
          </p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="group border-border bg-card transition-all hover:border-primary/30 hover:shadow-md"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Resources Preview Section */}
      <section id="resources" className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
                Resources tailored for student life
              </h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                From managing exam anxiety to building healthy relationships, our expert-curated
                resources address the real challenges you face every day.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "Evidence-based articles and guides",
                  "Guided meditation and mindfulness exercises",
                  "Video workshops from licensed therapists",
                  "Interactive self-assessment tools",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Heart className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-8 gap-2" asChild>
                <Link href="/register">
                  Explore Resources
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Stress Management", count: "12 resources", color: "bg-primary/10" },
                { title: "Anxiety Relief", count: "8 resources", color: "bg-accent/20" },
                { title: "Self-Care Tips", count: "15 resources", color: "bg-secondary" },
                { title: "Academic Success", count: "10 resources", color: "bg-primary/5" },
              ].map((cat) => (
                <Card key={cat.title} className={`border-border ${cat.color}`}>
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-foreground">{cat.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{cat.count}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <Card className="overflow-hidden border-primary/20 bg-primary/5">
          <CardContent className="p-8 text-center md:p-16">
            <Phone className="mx-auto mb-4 h-10 w-10 text-primary" />
            <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              Need immediate support?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
              If you are experiencing a mental health crisis, help is available right now.
              You are not alone, and reaching out is a sign of strength.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="gap-2 px-8">
                <Phone className="h-4 w-4" />
                Call 988 Lifeline
              </Button>
              <Button size="lg" variant="outline" className="gap-2 px-8" asChild>
                <Link href="/register">Join MindBridge</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Role Selection Section */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
            Choose your role
          </h2>
          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
            <Card className="group cursor-pointer border-border transition-all hover:border-primary/40 hover:shadow-lg">
              <Link href="/login?role=student">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Student</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Access mental health resources, schedule therapy sessions, and participate
                    in support groups.
                  </p>
                  <Button variant="ghost" className="mt-4 gap-2 text-primary">
                    Continue as Student
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Link>
            </Card>
            <Card className="group cursor-pointer border-border transition-all hover:border-primary/40 hover:shadow-lg">
              <Link href="/login?role=admin">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/20 transition-colors group-hover:bg-accent/30">
                    <Shield className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Administrator</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Manage mental health resources, update support services, and oversee
                    counseling sessions.
                  </p>
                  <Button variant="ghost" className="mt-4 gap-2 text-primary">
                    Continue as Admin
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
