"use client";

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Heart, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get("role") || "student"

  const [role, setRole] = useState<string>(defaultRole)
  const [showPassword, setShowPassword] = useState(false)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [step, setStep] = useState<"login" | "otp">("login")
  const [otp, setOtp] = useState("")

  const GENERATED_OTP = "123456" // demo OTP

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()

    if (!email || !password) {
      alert("Enter email and password")
      return
    }

    // simulate sending OTP
    alert("Verification code sent to email: 123456")
    setStep("otp")
  }

  function verifyOTP(e: React.FormEvent) {
    e.preventDefault()

    if (otp === GENERATED_OTP) {
      if (role === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/student/dashboard")
      }
    } else {
      alert("Invalid verification code")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {step === "login" ? "Login" : "Enter Verification Code"}
            </CardTitle>
            <CardDescription>
              {step === "login"
                ? "Sign in to access your account"
                : "Check your email for code"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {step === "login" && (
              <>
                <Tabs value={role} onValueChange={setRole} className="mb-6">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="student">Student</TabsTrigger>
                    <TabsTrigger value="admin">Admin</TabsTrigger>
                  </TabsList>
                </Tabs>

                <form onSubmit={handleLogin} className="flex flex-col gap-4">

                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Password</Label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit">Login</Button>
                </form>
              </>
            )}

            {step === "otp" && (
              <form onSubmit={verifyOTP} className="flex flex-col gap-4">
                <div>
                  <Label>Verification Code</Label>
                  <Input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6 digit code"
                  />
                </div>

                <Button type="submit">Verify Code</Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("login")}
                >
                  Back
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}