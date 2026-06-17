import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-blue-100 p-4">
      <Card className="w-full max-w-md bg-white shadow-lg border-slate-200">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-2xl">L</span>
            </div>
          </div>
          <CardTitle className="text-2xl text-slate-900">Create Account</CardTitle>
          <CardDescription className="text-slate-500">Get started with Loopency today</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-slate-700">First Name</Label>
                <Input id="firstName" placeholder="John" required className="border-slate-300 text-slate-900 placeholder:text-slate-400" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-slate-700">Last Name</Label>
                <Input id="lastName" placeholder="Doe" required className="border-slate-300 text-slate-900 placeholder:text-slate-400" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700">Email</Label>
              <Input id="email" type="email" placeholder="you@company.com" required className="border-slate-300 text-slate-900 placeholder:text-slate-400" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company" className="text-slate-700">Company Name</Label>
              <Input id="company" placeholder="Acme Corp" required className="border-slate-300 text-slate-900 placeholder:text-slate-400" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700">Password</Label>
              <Input id="password" type="password" placeholder="Min. 8 characters" required className="border-slate-300 text-slate-900 placeholder:text-slate-400" />
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium" asChild>
              <Link href="/dashboard">Create Account</Link>
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            <span className="text-slate-500">Already have an account? </span>
            <Link href="/login" className="text-blue-600 hover:text-blue-700 hover:underline font-semibold">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
