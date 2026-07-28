import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Link } from "react-router-dom"
import { LayoutDashboard, Mail } from "lucide-react"

import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "@/auth/AuthContext"
import { toast } from "sonner"
import { useState } from "react"

export default function VerifyEmail() {
    const navigate = useNavigate()
    const location = useLocation()
    const { verifyEmail } = useAuth()
    const email = location.state?.email

    const [isVerifying, setIsVerifying] = useState(false)

    const handleSimulatedVerify = async () => {
        setIsVerifying(true)
        // Simulate email link click
        // Simulate email link click
        await verifyEmail(email || "admin@demo.com") // In real flow we'd get email from query param or session
        // Only for demo purposes, we will verify the 'current' user if logged in, or generic

        toast.success("Email verified successfully!")
        setTimeout(() => navigate("/"), 1000)
    }


    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
            <Card className="w-full max-w-sm text-center">
                <CardHeader>
                    <div className="flex justify-center mb-6">
                        <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                            <Mail className="h-6 w-6" />
                        </div>
                    </div>
                    <CardTitle>Check your email</CardTitle>
                    <CardDescription>We have sent a verification link to <span className="font-medium text-foreground">{email || "your email address"}</span>.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Did not receive the email? Check your spam folder or try another email address.
                    </p>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button className="w-full" variant="outline">Resend Email</Button>
                    <Button
                        className="w-full bg-green-600 hover:bg-green-700"
                        onClick={handleSimulatedVerify}
                        disabled={isVerifying}
                    >
                        {isVerifying ? "Verifying..." : "Simulate: Click Verification Link"}
                    </Button>
                    <Link to="/login" className="text-sm text-slate-500 hover:text-slate-900 dark:hover:text-slate-200">
                        Skip, I'll confirm later
                    </Link>
                </CardFooter>
            </Card>
        </div>
    )
}
