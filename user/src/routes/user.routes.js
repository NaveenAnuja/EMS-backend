const express = require("express");
const UserController = require("../controllers/user.controller");
const router = express.Router();


/**
 * @swagger
 * /users:  
 *   get:
 *     summary: Returns a hello message
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: A hello message
 */
router.get('/', (req, res) => res.send('Hello World!'));
/**
 * @swagger
 * /users/create-user:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstname
 *               - username
 *               - email
 *               - password
 *               - phonenumber
 *               - role
 *             properties:
 *               firstname:
 *                 type: string
 *                 example: aura
 *               username:
 *                 type: string
 *                 example: auraadmin
 *               email:
 *                 type: string
 *                 format: email
 *                 example: aurasync@gmail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: aura12345@
 *               phonenumber:
 *                 type: string
 *                 example: 0771234567
 *               role:
 *                 type: string
 *                 example: admin
 *     responses:
 *       200:
 *         description: User created successfully. Verification email sent.
 *       400:
 *         description: User creation failed
 */
router.post('/create-user', UserController.createUser);

/**
 * @swagger
 * /users/login-user:
 *   post:
 *     summary: Log in a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: johndoe
 *               password:
 *                 type: string
 *                 example: secret123
 *     responses:
 *       200:
 *         description: Authentication successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 token:
 *                   type: string
 *       401:
 *         description: Password Incorrect
 *       403:
 *         description: User is not verified
 *       404:
 *         description: User not found
 */

router.post('/login-user', UserController.login);

/**
 * @swagger
 * /users/verify-email:
 *   post:
 *     summary: verify emnail
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: johndoe@gmail.com
 *               otp:
 *                 type: string
 *                 example: 123458
 *     responses:
 *       200:
 *         description: OTP verified!
 *       400:
 *         description: Invalid or expired OTP
 */

router.post('/verify-email', UserController.veryfyEmail);

/**
 * @swagger
 * /users/send-otp:
 *   post:
 *     summary: send otp to emnail
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: johndoe@gmail.com
 *     responses:
 *       200:
 *         description: OTP sent successfully!
 *       400:
 *         description: Sign Up first
 */

router.post('/send-otp', UserController.sendOtp);

/**
 * @swagger
 * /users/verify-otp:
 *   post:
 *     summary: verify otp
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: johndoe@gmail.com
 *               otp:
 *                 type: string
 *                 example: 123458
 *     responses:
 *       200:
 *         description: OTP verified!
 *       400:
 *         description: Invalid or expired OTP
 */
router.post('/verify-otp', UserController.veryfyOtp);

/**
 * @swagger
 * /users/reset-password:
 *   post:
 *     summary: reset password
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - newPassword
 *             properties:
 *               email:
 *                 type: string
 *                 example: johndoe@gmail.com
 *               newPassword:
 *                 type: string
 *                 example: 123458
 *     responses:
 *       200:
 *         description: Password reset successfully!
 *       500:
 *         description: Failed to reset password
 */
router.post('/reset-password', UserController.resetPassword);

/**
 * @swagger
 * /users/get-unverified-organizers:
 *   get:
 *     summary: Get all unverified organizers (paginated)
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: A list of unverified organizers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   email:
 *                     type: string
 *                   status:
 *                     type: string
 *                     example: unverified
 *       500:
 *         description: Failed to get organizers
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                 details:
 *                   type: string
 */

router.get('/get-unverified-organizers',UserController.getAllUnverifiedOrganizers);

/**
 * @swagger
 * /users/approve-organizer:
 *   post:
 *     summary: Approve an organizer and send verification email
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: organizer@example.com
 *     responses:
 *       200:
 *         description: Email sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: email sent successfully
 *       500:
 *         description: Failed to send email or update status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Failed to send email
 *                 details:
 *                   type: string
 *                   example: Email service not available
 */
router.post('/approve-organizer',UserController.approveOrganizer);

/**
 * @swagger
 * /users/get-coordinators:
 *   get:
 *     summary: Get a paginated list of all coordinators
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: A list of coordinators
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   email:
 *                     type: string
 *                   role:
 *                     type: string
 *       500:
 *         description: Failed to get coordinators
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Failed to get Coordinators
 *                 details:
 *                   type: string
 *                   example: Something went wrong on the server
 */

router.get('/get-coordinators',UserController.getAllCoordinators);

/**
 * @swagger
 * /users/:
 *   get:
 *     summary: Get a paginated list of all users
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: A list of users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: 12345
 *                   name:
 *                     type: string
 *                     example: John Doe
 *                   email:
 *                     type: string
 *                     example: john@example.com
 *                   role:
 *                     type: string
 *                     example: organizer
 *       500:
 *         description: Failed to get users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Failed to get Users
 *                 details:
 *                   type: string
 *                   example: Internal server error
 */

router.get('/get-users',UserController.getAllUsers);

/**
 * @swagger
 * /users/search-users:
 *   get:
 *     summary: Search users by username with pagination
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: username
 *         schema:
 *           type: string
 *           default: ""
 *         description: Username to search (partial or full)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of users per page
 *     responses:
 *       200:
 *         description: List of matched users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: 12345
 *                   name:
 *                     type: string
 *                     example: John Doe
 *                   email:
 *                     type: string
 *                     example: john@example.com
 *                   role:
 *                     type: string
 *                     example: coordinator
 *       500:
 *         description: Failed to search users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Failed to search Users
 *                 details:
 *                   type: string
 *                   example: Database connection error
 */
router.get('/search-users',UserController.searchUsers);
router.get('/get-current-user',UserController.getCurrentUser);


module.exports = router;