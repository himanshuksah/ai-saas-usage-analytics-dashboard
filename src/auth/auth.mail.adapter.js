/**
 * MOCK MAIL ADAPTER
 * -----------------
 * This file acts as a simulator for an Email Service Provider (ESP).
 * In a production app, replace these methods with API calls to your backend
 * (e.g., NodeJS/SendGrid, Firebase, AWS SES).
 */

const LOG_MAIL = true

export const MailAdapter = {
    /**
     * Send Verification Email
     * @param {string} to - Recipient email
     * @param {string} token - Verification token
     */
    async sendVerificationEmail(to, token) {
        return new Promise((resolve) => {
            const link = window.location.origin + `/verify-email?token=${token}&email=${to}`

            // SIMULATE NETWORK DELAY
            setTimeout(() => {
                if (LOG_MAIL) {
                    console.group("📧 [Mock Mail Adapter] Sending Verification Email")
                    console.log(`To: ${to}`)
                    console.log(`Subject: Verify your account`)
                    console.log(`Body: Click here to verify: ${link}`)
                    console.log(`Token: ${token}`)
                    console.groupEnd()
                }
                resolve({ success: true, message: "Verification email sent", preview: link })
            }, 800)
        })
    },

    /**
     * Send Password Reset Email
     * @param {string} to - Recipient email
     * @param {string} token - Reset token
     */
    async sendPasswordResetEmail(to, token) {
        return new Promise((resolve) => {
            const link = window.location.origin + `/reset-password?token=${token}&email=${to}`

            setTimeout(() => {
                if (LOG_MAIL) {
                    console.group("📧 [Mock Mail Adapter] Sending Password Reset Email")
                    console.log(`To: ${to}`)
                    console.log(`Subject: Reset your password`)
                    console.log(`Body: Click here to reset: ${link}`)
                    console.log(`Token: ${token}`)
                    console.groupEnd()
                }
                resolve({ success: true, message: "Reset link sent", preview: link })
            }, 800)
        })
    }
}
