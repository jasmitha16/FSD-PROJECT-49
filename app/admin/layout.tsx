import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar variant="admin" />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
