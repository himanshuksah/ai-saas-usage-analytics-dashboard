/**
 * AUTH CONFIGURATION
 * -----------------
 * This file contains all configuration constants for the authentication system.
 * Buyers can modify these values to customize the auth behavior.
 */

export const AUTH_CONFIG = {
    // LocalStorage Keys
    STORAGE_KEYS: {
        USER: "saas_user",
        TOKEN: "saas_token",
        USERS_DB: "saas_users_db", // Mock database for demo
    },

    // Demo Credentials
    DEMO_USER: {
        EMAIL: "admin@demo.com",
        PASSWORD: "admin123",
        NAME: "Demo Admin",
        ROLE: "admin"
    },

    // Routes
    ROUTES: {
        LOGIN: "/login",
        REGISTER: "/register",
        DASHBOARD: "/",
        VERIFY_EMAIL: "/verify-email",
        RESET_PASSWORD: "/reset-password",
        FORGOT_PASSWORD: "/forgot-password",
    },

    // Mock Delays (ms) - To simulate network latency
    DELAYS: {
        MIN: 500,
        MAX: 1500
    },

    // Auth Settings
    REQUIRE_VERIFICATION: true,
    TOKEN_EXPIRY_DAYS: 7,
}
