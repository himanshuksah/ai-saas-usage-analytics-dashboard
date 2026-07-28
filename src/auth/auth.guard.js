import { AUTH_CONFIG } from "./auth.config"

/**
 * AUTH GUARD
 * ----------
 * Centralizes route protection logic.
 * Used by ProtectedRoute components or Router Loaders.
 */

export const AuthGuard = {
    /**
     * Check if user is allowed to access protected routes.
     * @param {Object} user - The user object from session
     * @returns {boolean} - True if access granted
     */
    canAccessDashboard(user) {
        if (!user) return false

        // If verification is strictly required
        if (AUTH_CONFIG.REQUIRE_VERIFICATION && !user.isVerified) {
            return false
        }

        return true
    },

    /**
     * Get redirect path for unauthorized access
     * @param {Object} user - The user object
     * @returns {string} - Path to redirect to
     */
    getRedirectPath(user) {
        if (!user) return AUTH_CONFIG.ROUTES.LOGIN

        if (AUTH_CONFIG.REQUIRE_VERIFICATION && !user.isVerified) {
            return AUTH_CONFIG.ROUTES.VERIFY_EMAIL
        }

        return AUTH_CONFIG.ROUTES.LOGIN
    }
}
