import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "@/auth/AuthContext"
import { useState } from "react"
import { LayoutDashboard, Eye, EyeOff, Info } from "lucide-react"
import { toast } from "sonner"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function Login() {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        const formData = new FormData(e.target)
        const email = formData.get("email")
        const password = formData.get("password")

        try {
            await login(email, password)
            toast.success("Welcome back! Logged in successfully.")
            navigate("/")
        } catch (error) {
            toast.error("Invalid credentials. Try any password >= 3 chars.")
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
                    <CardTitle>Welcome back</CardTitle>
                    <CardDescription>Enter your email to sign in to your account</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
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
                                    autoComplete="current-password"
                                    className="pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <Alert className="bg-primary-50 border-primary-100 dark:bg-primary-900/20 dark:border-primary-800">
                            <Info className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                            <AlertDescription className="text-xs text-primary-800 dark:text-primary-300 ml-2">
                                <strong>Demo Credentials:</strong><br />
                                Email: <code>admin@demo.com</code><br />
                                Password: <code>admin123</code>
                            </AlertDescription>
                        </Alert>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button className="w-full" disabled={isLoading}>
                            {isLoading ? "Signing in..." : "Sign In"}
                        </Button>
                        <div className="text-sm text-center text-slate-500">
                            Don't have an account? <Link to="/register" className="underline text-primary-600">Sign up</Link>
                        </div>
                        <div className="text-sm text-center">
                            <Link to="/forgot-password" className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-300">Forgot your password?</Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
