import Link from "next/link"
import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MindBridge</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Supporting student mental health and well-being through accessible resources,
              professional counseling, and community connection.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Platform</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/student/resources" className="text-sm text-muted-foreground hover:text-foreground">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/student/sessions" className="text-sm text-muted-foreground hover:text-foreground">
                  Counseling
                </Link>
              </li>
              <li>
                <Link href="/student/groups" className="text-sm text-muted-foreground hover:text-foreground">
                  Support Groups
                </Link>
              </li>
              <li>
                <Link href="/student/forum" className="text-sm text-muted-foreground hover:text-foreground">
                  Community Forum
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Support</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <span className="text-sm text-muted-foreground">Crisis Hotline: 988</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">Crisis Text: Text HOME to 741741</span>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Legal</h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            {'If you are in immediate danger, please call 911. For mental health crisis support, call or text 988.'}
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {'2026 MindBridge. All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
