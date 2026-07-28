import { Link, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "@/auth/AuthContext"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    Users,
    BarChart3,
    CreditCard,
    Coins,
    TrendingUp,
    Settings,
    Shield,
    FileText,
    Bell,
    LogOut
} from "lucide-react"

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Users, label: "Users Management", href: "/users" },
    { icon: BarChart3, label: "API Analytics", href: "/api-analytics" },
    { icon: Coins, label: "Token Management", href: "/tokens" },
    { icon: CreditCard, label: "Subscription & Billing", href: "/billing" },
    { icon: TrendingUp, label: "Revenue Analytics", href: "/revenue" },
    { icon: Bell, label: "Notifications", href: "/notifications" },
    { icon: FileText, label: "System Logs", href: "/logs" },
    { icon: Shield, label: "Roles & Permissions", href: "/roles" },
    { icon: Settings, label: "Settings", href: "/settings" },
]

export function Sidebar({ sidebarOpen, closeSidebar }) {
    const location = useLocation()
    const navigate = useNavigate()
    const { logout } = useAuth()
    const pathname = location.pathname

    return (
        <aside className={cn(
            "fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200/50 bg-white/80 backdrop-blur-xl dark:border-dark-border/50 dark:bg-dark-card/80 transition-transform lg:translate-x-0 shadow-lg lg:shadow-none",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
            <div className="flex h-16 items-center border-b border-slate-200 px-6 dark:border-dark-border">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-600 dark:text-primary-400">
                    <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center text-white">
                        AI
                    </div>
                    <span>SaaSAdmin</span>
                </Link>
            </div>

            <div className="h-[calc(100vh-4rem)] overflow-y-auto py-4">
                <nav className="space-y-1 px-3">
                    {sidebarItems.map((item) => {
                        const isActive = item.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(item.href)
                        return (
                            <Link
                                key={item.href}
                                to={item.href}
                                onClick={closeSidebar} // Close sidebar on mobile navigation
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="absolute bottom-4 left-0 w-full px-3">
                    <button
                        onClick={() => {
                            logout()
                            toast.success("Logged out successfully")
                            navigate("/login")
                        }}
                        className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        Logout
                    </button>
                </div>
            </div>
        </aside>
    )
}
