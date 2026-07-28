import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "@/components/theme-provider"
import DashboardLayout from "@/layouts/DashboardLayout"
import Dashboard from "@/pages/Dashboard"
import UsersManagement from "@/pages/Users"
import ApiAnalytics from "@/pages/ApiAnalytics"
import RevenueAnalytics from "@/pages/RevenueAnalytics"
import UserProfile from "@/pages/UserProfile"
import Billing from "@/pages/Billing"
import Roles from "@/pages/Roles"
import SystemLogs from "@/pages/SystemLogs"
import Settings from "@/pages/Settings"

import Notifications from "@/pages/Notifications"
import TokenManagement from "@/pages/TokenManagement"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import NotFound from "@/pages/NotFound"
import Documentation from "@/pages/Documentation"
import ForgotPassword from "@/pages/ForgotPassword"
import ResetPassword from "@/pages/ResetPassword"
import VerifyEmail from "@/pages/VerifyEmail"
import { Toaster } from "@/components/ui/sonner"

// Placeholder pages
const Placeholder = ({ title }) => <div className="p-4"><h1 className="text-2xl font-bold">{title}</h1><p className="text-slate-500">Coming Soon</p></div>

import { AuthProvider, useAuth } from "@/auth/AuthContext"
import ProtectedRoute from "@/auth/ProtectedRoute"
import { Navigate } from "react-router-dom"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AuthProvider>
        <Router>
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="users" element={<UsersManagement />} />
                <Route path="users/:id" element={<UserProfile />} />
                <Route path="api-analytics" element={<ApiAnalytics />} />
                <Route path="tokens" element={<TokenManagement />} />
                <Route path="billing" element={<Billing />} />
                <Route path="revenue" element={<RevenueAnalytics />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="logs" element={<SystemLogs />} />
                <Route path="roles" element={<Roles />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Route>

            <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
            <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
            <Route path="/forgot-password" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />
            <Route path="/reset-password" element={<PublicOnlyRoute><ResetPassword /></PublicOnlyRoute>} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/docs" element={<Documentation />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
        <Toaster />
      </AuthProvider>
    </ThemeProvider>
  )
}

function PublicOnlyRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return null
  return isAuthenticated ? <Navigate to="/" /> : children
}

export default App
