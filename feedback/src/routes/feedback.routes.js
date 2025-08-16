const express = require("express");
const router = express.Router();
const controller = require("../controllers/feedback.controller")

/**
 * @swagger
 * /feedback:  
 *   get:
 *     summary: Returns a hello message
 *     tags: [Feedback]
 *     responses:
 *       200:
 *         description: A hello message
 */
router.get('/', (req, res) => res.send('Hello World!'));

/**
 * @swagger
 * /feedback/get-feedbacks:
 *   get:
 *     summary: Get paginated list of feedbacks
 *     tags: [Feedback]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number (default is 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of feedbacks per page (default is 10)
 *     responses:
 *       200:
 *         description: Successfully retrieved feedbacks
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 50
 *                 page:
 *                   type: integer
 *                   example: 1
 *                 limit:
 *                   type: integer
 *                   example: 10
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       message:
 *                         type: string
 *                         example: "Great service!"
 *                       user:
 *                         type: string
 *                         example: "John Doe"
 *       500:
 *         description: Server error
 */
router.get("/get-feedbacks", controller.getFeedback);

/**
 * @swagger
 * /feedback/create-feedback:
 *   post:
 *     summary: Submit new feedback for an event
 *     tags: [Feedback]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *               - eventName
 *               - attendeeName
 *               - content
 *               - starCount
 *             properties:
 *               eventId:
 *                 type: string
 *                 example: "evt_12345"
 *               eventName:
 *                 type: string
 *                 example: "Tech Conference 2025"
 *               attendeeName:
 *                 type: string
 *                 example: "John Doe"
 *               content:
 *                 type: string
 *                 example: "Great event! Well organized and informative."
 *               starCount:
 *                 type: integer
 *                 example: 5
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-08-09"
 *                 description: If not provided, defaults to today's date
 *               time:
 *                 type: string
 *                 format: time
 *                 example: "14:30:00"
 *                 description: If not provided, defaults to current server time
 *     responses:
 *       201:
 *         description: Feedback submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Feedback submitted successfully"
 *                 feedback:
 *                   type: object
 *                   properties:
 *                     eventId:
 *                       type: string
 *                       example: "evt_12345"
 *                     eventName:
 *                       type: string
 *                       example: "Tech Conference 2025"
 *                     attendeeName:
 *                       type: string
 *                       example: "John Doe"
 *                     content:
 *                       type: string
 *                       example: "Great event! Well organized and informative."
 *                     starCount:
 *                       type: integer
 *                       example: 5
 *                     date:
 *                       type: string
 *                       example: "2025-08-09"
 *                     time:
 *                       type: string
 *                       example: "14:30:00"
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */
router.post('/create-feedback', controller.sendFeedback);

module.exports = router;
