import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "@/auth/AuthContext"
import { useState } from "react"
import { LayoutDashboard, Eye, EyeOff, Check, X, User } from "lucide-react"
import { toast } from "sonner"
import { Progress } from "@/components/ui/progress"

export default function Register() {
    const navigate = useNavigate()
    const { register } = useAuth()
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [passwordStrength, setPasswordStrength] = useState(0)

    const checkStrength = (pass) => {
        let score = 0
        if (pass.length > 6) score += 25
        if (pass.match(/[A-Z]/)) score += 25
        if (pass.match(/[0-9]/)) score += 25
        if (pass.match(/[^A-Za-z0-9]/)) score += 25
        setPasswordStrength(score)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        const formData = new FormData(e.target)
        const name = formData.get("name")
        const email = formData.get("email")
        const password = formData.get("password")
        const confirmPassword = formData.get("confirmPassword")

        if (password !== confirmPassword) {
            toast.error("Passwords do not match")
            setIsLoading(false)
            return
        }

        try {
            await register(email, password, name)
            toast.success("Account created! Please verify your email.")
            navigate("/verify-email", { state: { email } })
        } catch (error) {
            toast.error("Registration failed. Please try again.")
        } finally {
            setIsLoading(false)
        }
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
                    <CardTitle>Create an account</CardTitle>
                    <CardDescription>Enter your email below to create your account</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Full Name</label>
                            <div className="relative">
                                <Input placeholder="John Doe" type="text" name="name" required autoComplete="name" className="pl-10" />
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input placeholder="m@example.com" type="email" name="email" required autoComplete="email" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Password</label>
                            <div className="relative">
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    required
                                    autoComplete="new-password"
                                    className="pr-10"
                                    onChange={(e) => checkStrength(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            <Progress value={passwordStrength} className="h-1 bg-slate-100 dark:bg-slate-800" indicatorClassName={passwordStrength < 50 ? "bg-red-500" : passwordStrength < 100 ? "bg-yellow-500" : "bg-green-500"} />
                            <p className="text-xs text-slate-500">
                                Strength: {passwordStrength < 50 ? "Weak" : passwordStrength < 100 ? "Medium" : "Strong"}
                            </p>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Confirm Password</label>
                            <Input type="password" name="confirmPassword" required autoComplete="new-password" />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button className="w-full" disabled={isLoading}>
                            {isLoading ? "Creating account..." : "Sign Up"}
                        </Button>
                        <div className="text-sm text-center text-slate-500">
                            Already have an account? <Link to="/login" className="underline text-primary-600">Login</Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
