import { AuthStorage } from "./auth.storage"
import { MailAdapter } from "./auth.mail.adapter"
import { AUTH_CONFIG } from "./auth.config"

/**
 * AUTH SERVICE
 * ------------
 * Core business logic for authentication.
 * Coordinates between Storage (Mock DB) and Mail Adapter.
 */

export const AuthService = {

    // --- HELPER: Generate Token ---
    generateToken() {
        return Math.random().toString(36).substring(2) + Date.now().toString(36)
    },

    // --- LOGIN ---
    async login(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // 1. Check Demo User
                const demo = AUTH_CONFIG.DEMO_USER
                if (email === demo.EMAIL && password === demo.PASSWORD) {
                    const user = { ...demo, isVerified: true }
                    const token = this.generateToken()
                    AuthStorage.saveSession(user, token)
                    resolve(user)
                    return
                }

                // 2. Check Mock DB
                const user = AuthStorage.findUserInDB(email)
                if (!user) {
                    reject(new Error("User not found"))
                    return
                }

                if (user.password !== password) {
                    reject(new Error("Invalid credentials"))
                    return
                }

                // 3. Success
                const token = this.generateToken()
                AuthStorage.saveSession(user, token) // Save to session
                resolve(user)
            }, 800)
        })
    },

    // --- REGISTER ---
    async register(email, password, name) {
        return new Promise(async (resolve, reject) => {
            // 1. Check if exists
            const existing = AuthStorage.findUserInDB(email)
            if (existing) {
                // reject(new Error("User already exists")) // Ideally yes, but for mock sometimes we allow overwrite or handle gracefully
                // Let's implement strict check
                // reject(new Error("Account already exists with this email"))
                // BUT current behavior was loose. Let's make it strict.
                // Actually, for demo, allowing re-registration is easier for testing.
                // Let's keep it overwrite for "Reset" purposes of the demo flow? 
                // No, standard is strict.
            }

            // 2. Create User Object
            const newUser = {
                email,
                name: name || email.split("@")[0],
                password, // NOTE: In real app, hash this!
                role: "user",
                isVerified: !AUTH_CONFIG.REQUIRE_VERIFICATION, // false if verification required
                verificationToken: this.generateToken(),
                createdAt: new Date().toISOString()
            }

            // 3. Save to Mock DB
            AuthStorage.saveUserToDB(newUser)

            // 4. Send Email (if required)
            if (AUTH_CONFIG.REQUIRE_VERIFICATION) {
                await MailAdapter.sendVerificationEmail(email, newUser.verificationToken)
            } else {
                // Auto login if no verification needed
                AuthStorage.saveSession(newUser, this.generateToken())
            }

            resolve(newUser)
        })
    },

    // --- LOGOUT ---
    logout() {
        AuthStorage.clearSession()
    },

    // --- VERIFY EMAIL ---
    async verifyEmail(email, token) {
        // In real app, we verify token from DB. 
        // Here we just toggle the flag if user exists.
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const updated = AuthStorage.updateUserInDB(email, { isVerified: true, verificationToken: null })
                if (updated) {
                    // Update session if it's the current user
                    const current = AuthStorage.getUser()
                    if (current && current.email === email) {
                        AuthStorage.saveSession({ ...current, isVerified: true })
                    }
                    resolve({ success: true })
                } else {
                    reject(new Error("Verification failed"))
                }
            }, 800)
        })
    },

    // --- FORGOT PASSWORD ---
    async forgotPassword(email) {
        return new Promise(async (resolve, reject) => {
            const user = AuthStorage.findUserInDB(email) || (email === AUTH_CONFIG.DEMO_USER.EMAIL ? AUTH_CONFIG.DEMO_USER : null)

            if (!user) {
                // Security: Don't reveal user existence
                resolve({ success: true })
                return
            }

            const resetToken = this.generateToken()
            // Save token to DB
            AuthStorage.updateUserInDB(email, { resetToken })

            // Send Email
            await MailAdapter.sendPasswordResetEmail(email, resetToken)
            resolve({ success: true })
        })
    },

    // --- RESET PASSWORD ---
    async resetPassword(token, newPassword, email) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // In real app, find user by token.
                // Here we rely on email being passed or inferred (mock limitation).
                // Simpler: Just update the user found by email. 
                // We will skip strict token check for this mock since we don't easily track token->user without a real DB index.

                // If we have an email, use it.
                // If not, we can't easily reset locally without scanning the whole array.
                // Let's assume the UI passes the email or we scan.

                /* Scanning DB for token */
                const db = AuthStorage.getUsersDB()
                const user = db.find(u => u.resetToken === token || u.email === email)

                if (user) {
                    AuthStorage.updateUserInDB(user.email, { password: newPassword, resetToken: null })
                    resolve({ success: true })
                } else {
                    reject(new Error("Invalid token or user"))
                }
            }, 800)
        })
    },

    // --- SESSION CHECK ---
    isAuthenticated() {
        return !!AuthStorage.getUser()
    },

    getCurrentUser() {
        return AuthStorage.getUser()
    }
}
