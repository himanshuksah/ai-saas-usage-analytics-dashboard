import { Link } from "react-router-dom"
import { useAuth } from "@/auth/AuthContext"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Bell, Search, Menu } from "lucide-react"

export function Header({ openSidebar }) {
    const { theme, setTheme } = useTheme()
    const { user } = useAuth()

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur dark:border-dark-border dark:bg-dark-card/80">
            <div className="flex items-center gap-4">
                <button className="lg:hidden" onClick={openSidebar}>
                    <Menu className="h-6 w-6 text-slate-600 dark:text-slate-400" />
                </button>
                <div className="hidden md:flex items-center rounded-lg bg-slate-100 px-3 py-1.5 dark:bg-slate-800">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        aria-label="Search"
                        className="bg-transparent border-none focus:outline-none text-sm ml-2 w-64 text-slate-900 dark:text-slate-100 placeholder:text-slate-500"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Link to="/notifications">
                    <Button variant="ghost" size="icon" className="relative">
                        <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                    </Button>
                </Link>

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                    <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>

                <Link to="/settings" className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700 hover:opacity-80 transition-opacity">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{user?.name || "User"}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user?.role || "Member"}</p>
                    </div>
                    <div className="h-9 w-9 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-semibold uppercase">
                        {user?.name?.[0] || "U"}
                    </div>
                </Link>
            </div>
        </header>
    )
}
