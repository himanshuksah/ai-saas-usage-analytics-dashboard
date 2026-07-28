import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Link } from "react-router-dom"
import { LayoutDashboard, ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { toast } from "sonner"

export default function ForgotPassword() {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            toast.success("Reset link sent! Check your email.")
            navigate("/login")
        }, 1500)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="flex items-center gap-2 font-bold text-xl text-primary-600">
                            <LayoutDashboard className="h-6 w-6" />
                            <span>SaaS Dash</span>
                        </div>
                    </div>
                    <CardTitle>Reset your password</CardTitle>
                    <CardDescription>Enter your email address and we will send you a link to reset your password.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email address</label>
                            <Input placeholder="name@example.com" type="email" required />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button className="w-full" disabled={isLoading}>
                            {isLoading ? "Sending Link..." : "Send Reset Link"}
                        </Button>
                        <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-slate-200">
                            <ArrowLeft className="h-4 w-4" /> Back to Login
                        </Link>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
