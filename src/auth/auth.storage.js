import { AUTH_CONFIG } from "./auth.config"

/**
 * AUTH STORAGE ADAPTER
 * --------------------
 * Centralizes all localStorage interactions.
 * Replace methods here to switch to different storage engines (cookies, sessionStorage, etc).
 */

export const AuthStorage = {
    // --- Session Management ---

    saveSession(user, token) {
        if (!user) return
        localStorage.setItem(AUTH_CONFIG.STORAGE_KEYS.USER, JSON.stringify(user))
        if (token) localStorage.setItem(AUTH_CONFIG.STORAGE_KEYS.TOKEN, token)
    },

    clearSession() {
        localStorage.removeItem(AUTH_CONFIG.STORAGE_KEYS.USER)
        localStorage.removeItem(AUTH_CONFIG.STORAGE_KEYS.TOKEN)
    },

    getUser() {
        const userStr = localStorage.getItem(AUTH_CONFIG.STORAGE_KEYS.USER)
        try {
            return userStr ? JSON.parse(userStr) : null
        } catch {
            return null
        }
    },

    getToken() {
        return localStorage.getItem(AUTH_CONFIG.STORAGE_KEYS.TOKEN)
    },

    // --- Mock Database (For Demo Purposes) ---

    getUsersDB() {
        try {
            const db = localStorage.getItem(AUTH_CONFIG.STORAGE_KEYS.USERS_DB)
            return db ? JSON.parse(db) : []
        } catch {
            return []
        }
    },

    saveUserToDB(user) {
        const db = this.getUsersDB()
        // Check if user exists
        const index = db.findIndex(u => u.email === user.email)
        if (index >= 0) {
            db[index] = { ...db[index], ...user }
        } else {
            db.push(user)
        }
        localStorage.setItem(AUTH_CONFIG.STORAGE_KEYS.USERS_DB, JSON.stringify(db))
    },

    findUserInDB(email) {
        const db = this.getUsersDB()
        return db.find(u => u.email === email)
    },

    updateUserInDB(email, updates) {
        const db = this.getUsersDB()
        const index = db.findIndex(u => u.email === email)
        if (index >= 0) {
            const updatedUser = { ...db[index], ...updates }
            db[index] = updatedUser
            localStorage.setItem(AUTH_CONFIG.STORAGE_KEYS.USERS_DB, JSON.stringify(db))
            return updatedUser
        }
        return null
    }
}
