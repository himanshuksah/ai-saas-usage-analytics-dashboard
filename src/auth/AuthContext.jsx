import { createContext, useContext, useState, useEffect } from "react"
import { AuthService } from "./auth.service"
import { AuthStorage } from "./auth.storage"

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Init session from storage
        const storedUser = AuthStorage.getUser()
        if (storedUser) {
            setUser(storedUser)
        }
        setLoading(false)
    }, [])

    // Methods delegate to AuthService but also update local React State

    const login = async (email, password) => {
        const user = await AuthService.login(email, password)
        setUser(user)
        return user
    }

    const register = async (email, password, name) => {
        const user = await AuthService.register(email, password, name)
        // Note: AuthService.register might NOT return a session if verification is needed.
        // If it handles auto-login, it saves to storage.
        // Let's update state if storage has it.
        const session = AuthStorage.getUser()
        if (session) setUser(session)
        return user
    }

    const logout = () => {
        AuthService.logout()
        setUser(null)
    }

    const verifyEmail = async (email, token) => {
        await AuthService.verifyEmail(email, token)
        // Refresh user state if it changed (e.g. isVerified flag)
        const updated = AuthStorage.getUser()
        if (updated) setUser(updated)
    }

    const forgotPassword = async (email) => {
        await AuthService.forgotPassword(email)
    }

    const confirmResetPassword = async (newPassword, token, email) => {
        // Pass token/email if available. For our mock UI, we often rely on context or input.
        // We'll let the Service handle the "Scan DB" fallback if token is missing/mocked.
        await AuthService.resetPassword(token, newPassword, email)
    }

    return (
        <AuthContext.Provider value={{
            user,
            login,
            register,
            logout,
            verifyEmail,
            resetPassword: forgotPassword,
            confirmResetPassword,
            loading,
            isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    )
}


export const useAuth = () => useContext(AuthContext)
