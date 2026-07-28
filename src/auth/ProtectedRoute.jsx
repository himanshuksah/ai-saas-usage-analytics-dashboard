import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "./AuthContext"
import { AuthGuard } from "./auth.guard"

export default function ProtectedRoute() {
    const { user, loading } = useAuth()

    if (loading) {
        // Optimistic UI or Spinner
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    }

    if (!AuthGuard.canAccessDashboard(user)) {
        const redirect = AuthGuard.getRedirectPath(user)
        return <Navigate to={redirect} replace />
    }

    return <Outlet />
}
