import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 text-center px-4">
            <h1 className="text-9xl font-extrabold text-slate-200 dark:text-slate-800">404</h1>
            <div className="absolute">
                <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-slate-950 dark:border dark:border-slate-800">
                    <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-slate-100">Page Not Found</h2>
                    <p className="text-slate-500 mb-6 dark:text-slate-400">Oops! The page you are looking for does not exist.</p>
                    <Button asChild>
                        <Link to="/">Return Dashboard</Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}
