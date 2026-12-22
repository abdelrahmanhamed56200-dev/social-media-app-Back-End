/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication, account verification and session management
 */

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     accessCookie:
 *       type: apiKey
 *       in: cookie
 *       name: access_token
 *       description: Access token stored in an HttpOnly cookie.
 *     refreshCookie:
 *       type: apiKey
 *       in: cookie
 *       name: refresh_token
 *       description: Refresh token stored in an HttpOnly cookie.
 *
 *   schemas:
 *     RegisterRequest:
 *       type: object
 *       required:
 *         - userName
 *         - email
 *         - password
 *       properties:
 *         userName:
 *           type: string
 *           minLength: 2
 *           maxLength: 20
 *           example: johndoe
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         password:
 *           type: string
 *           minLength: 8
 *           example: Password123
 *         phoneNumber:
 *           type: string
 *           example: "01012345678"
 *         gender:
 *           type: string
 *           enum: [male, female]
 *           example: male
 *
 *     LoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         password:
 *           type: string
 *           example: Password123
 *
 *     EmailRequest:
 *       type: object
 *       required:
 *         - email
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *
 *     VerifyAccountRequest:
 *       type: object
 *       required:
 *         - email
 *         - code
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         code:
 *           type: string
 *           minLength: 6
 *           maxLength: 6
 *           example: "123456"
 *
 *     ResetPasswordRequest:
 *       type: object
 *       required:
 *         - email
 *         - code
 *         - newPassword
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         code:
 *           type: string
 *           pattern: '^[0-9]{6}$'
 *           example: "123456"
 *         newPassword:
 *           type: string
 *           minLength: 8
 *           example: NewPassword123
 *
 *     VerifyLoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - code
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         code:
 *           type: string
 *           pattern: '^[0-9]{6}$'
 *           example: "123456"
 *
 *     EnableTwoStepRequest:
 *       type: object
 *       required:
 *         - code
 *       properties:
 *         code:
 *           type: string
 *           pattern: '^[0-9]{6}$'
 *           example: "123456"
 *
 *     GoogleLoginRequest:
 *       type: object
 *       required:
 *         - idToken
 *       properties:
 *         idToken:
 *           type: string
 *           example: google-id-token
 *
 *     AuthSuccessResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Operation completed successfully
 *
 *     AuthErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Invalid credentials
 *
 *     RegisterResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: User created successfully
 *         data:
 *           type: object
 *           properties:
 *             _id:
 *               type: string
 *               example: 65f123456789abcdef123456
 *             userName:
 *               type: string
 *               example: johndoe
 *             email:
 *               type: string
 *               example: john@example.com
 *             isVerified:
 *               type: boolean
 *               example: false
 *
 *     LoginOtpResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: OTP verification required
 *         data:
 *           type: object
 *           description: Login verification information returned by the service.
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new account
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RegisterResponse'
 *       400:
 *         description: Invalid request data
 *       409:
 *         description: Account conflict
 *       429:
 *         description: Too many registration attempts
 *       500:
 *         description: Internal server error
 *
 * /auth/login:
 *   post:
 *     summary: Login with email and password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful or OTP verification required
 *         headers:
 *           Set-Cookie:
 *             description: Access and refresh cookies may be set after successful authentication.
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - $ref: '#/components/schemas/AuthSuccessResponse'
 *                 - $ref: '#/components/schemas/LoginOtpResponse'
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Invalid credentials
 *       429:
 *         description: Too many login attempts
 *       500:
 *         description: Internal server error
 *
 * /auth/refresh:
 *   post:
 *     summary: Refresh the current session
 *     tags: [Auth]
 *     security:
 *       - refreshCookie: []
 *     responses:
 *       200:
 *         description: Session refreshed successfully
 *         headers:
 *           Set-Cookie:
 *             description: Updated access and refresh cookies.
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       401:
 *         description: Missing or invalid refresh token
 *       429:
 *         description: Too many refresh attempts
 *       500:
 *         description: Internal server error
 *
 * /auth/logout:
 *   post:
 *     summary: Logout and revoke the current refresh session
 *     tags: [Auth]
 *     security:
 *       - refreshCookie: []
 *     responses:
 *       200:
 *         description: Logout successful; authentication cookies are cleared
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       401:
 *         description: Missing or invalid refresh token
 *       429:
 *         description: Too many requests
 *       500:
 *         description: Internal server error
 *
 * /auth/verify-account:
 *   patch:
 *     summary: Verify a newly registered account
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VerifyAccountRequest'
 *     responses:
 *       200:
 *         description: Account verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       400:
 *         description: Invalid or expired verification code
 *       429:
 *         description: Too many verification attempts
 *       500:
 *         description: Internal server error
 *
 * /auth/send-otp:
 *   post:
 *     summary: Send an OTP code to an email address
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EmailRequest'
 *     responses:
 *       200:
 *         description: OTP code sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       400:
 *         description: Invalid request data
 *       429:
 *         description: Too many OTP requests
 *       500:
 *         description: Internal server error
 *
 * /auth/reset-password:
 *   patch:
 *     summary: Reset password using an OTP code
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ResetPasswordRequest'
 *     responses:
 *       200:
 *         description: Password reset successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       400:
 *         description: Invalid or expired OTP code
 *       429:
 *         description: Too many verification attempts
 *       500:
 *         description: Internal server error
 *
 * /auth/verify-to-login:
 *   post:
 *     summary: Complete login using an OTP code
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VerifyLoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         headers:
 *           Set-Cookie:
 *             description: Authentication cookies are set after successful verification.
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       400:
 *         description: Invalid or expired OTP code
 *       429:
 *         description: Too many verification attempts
 *       500:
 *         description: Internal server error
 *
 * /auth/login-with-google:
 *   post:
 *     summary: Login or register using Google
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GoogleLoginRequest'
 *     responses:
 *       200:
 *         description: Google login successful
 *         headers:
 *           Set-Cookie:
 *             description: Authentication cookies are set after successful login.
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       400:
 *         description: Invalid Google ID token
 *       429:
 *         description: Too many login attempts
 *       500:
 *         description: Internal server error
 *
 * /auth/enable-2-step-otp:
 *   post:
 *     summary: Send OTP to enable two-step verification
 *     tags: [Auth]
 *     security:
 *       - accessCookie: []
 *     responses:
 *       200:
 *         description: Two-step verification code sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       401:
 *         description: Authentication required
 *       429:
 *         description: Too many OTP requests
 *       500:
 *         description: Internal server error
 *
 * /auth/enable-2-step-verification:
 *   patch:
 *     summary: Enable two-step verification using an OTP code
 *     tags: [Auth]
 *     security:
 *       - accessCookie: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EnableTwoStepRequest'
 *     responses:
 *       200:
 *         description: Two-step verification enabled successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthSuccessResponse'
 *       400:
 *         description: Invalid or expired OTP code
 *       401:
 *         description: Authentication required
 *       429:
 *         description: Too many verification attempts
 *       500:
 *         description: Internal server error
 */
