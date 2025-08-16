const express = require("express");
const TicketController = require("../controllers/ticket.controller");
const router = express.Router();

/**
 * @swagger
 * /tickets:  
 *   get:
 *     summary: Returns a hello message
 *     tags: [Tickets]
 *     responses:
 *       200:
 *         description: A hello message
 */
router.get('/', (req, res) => res.send('Hello World!'));

/**
 * @swagger
 * /tickets/generate-ticket:
 *   post:
 *     summary: Generate a ticket and return a QR code
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullname:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 example: "john@example.com"
 *               ticketType:
 *                 type: string
 *                 example: "VIP"
 *               eventPrice:
 *                 type: number
 *                 example: 150.00
 *               phonenumber:
 *                 type: string
 *                 example: "+94771234567"
 *               address:
 *                 type: string
 *                 example: "123 Main Street"
 *               city:
 *                 type: string
 *                 example: "Colombo"
 *               eventId:
 *                 type: integer
 *                 example: 12345
 *               eventTitle:
 *                 type: string
 *                 example: "Summer Music Festival"
 *               eventStartDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-08-15T19:00:00Z"
 *               username:
 *                 type: string
 *                 example: "sayuru123"
 *               status:
 *                 type: string
 *                 example: "pending"
 *     responses:
 *       201:
 *         description: Ticket generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ticketId:
 *                   type: string
 *                 qrCode:
 *                   type: string
 *       500:
 *         description: Internal server error
 */

router.post("/generate-ticket", TicketController.genreteTicket);

/**
 * @swagger
 * /tickets/verify-ticket:
 *   post:
 *     summary: Verifies the existence and validity of a ticket
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               ticketId: "abc123"
 *     responses:
 *       200:
 *         description: Ticket verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ticket verified
 *       404:
 *         description: Ticket not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ticket not found
 *       500:
 *         description: Internal server error
 */

router.post("/verify-ticket", TicketController.verifyTicket);

/**
 * @swagger
 * /tickets/start:
 *   post:
 *     summary: Generates payment hash for initiating a transaction
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *               - amount
 *               - currency
 *             properties:
 *               order_id:
 *                 type: string
 *                 example: "ORD123"
 *               amount:
 *                 type: string
 *                 example: "1000.00"
 *               currency:
 *                 type: string
 *                 example: "LKR"
 *     responses:
 *       200:
 *         description: Hash generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 hash:
 *                   type: string
 *                   example: "A6B1C2D3E4F5..."
 *                 merchant_id:
 *                   type: string
 *                   example: "1212345"
 *       500:
 *         description: Internal server error
 */

router.post("/start", TicketController.startPayment);

/**
 * @swagger
 * /tickets/notify:
 *   post:
 *     summary: Handles payment notification from gateway
 *     tags: [Tickets]
 *     description: Validates MD5 signature and payment status from the payment provider (e.g., PayHere).
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - merchant_id
 *               - order_id
 *               - payhere_amount
 *               - payhere_currency
 *               - status_code
 *               - md5sig
 *             properties:
 *               merchant_id:
 *                 type: string
 *                 example: "1212345"
 *               order_id:
 *                 type: string
 *                 example: "ORD123"
 *               payhere_amount:
 *                 type: string
 *                 example: "1000.00"
 *               payhere_currency:
 *                 type: string
 *                 example: "LKR"
 *               status_code:
 *                 type: string
 *                 example: "2"
 *               md5sig:
 *                 type: string
 *                 example: "ABCDEF123456..."
 *     responses:
 *       200:
 *         description: Payment verified successfully
 *       400:
 *         description: Payment verification failed
 */

router.post("/notify",TicketController.notifyPaymemt);

/**
 * @swagger
 * /tickets/update-ticket/{id}:
 *   put:
 *     summary: Updates the status of a ticket (e.g., to verified)
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the ticket to update
 *     responses:
 *       200:
 *         description: Ticket status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ticket verified
 *       404:
 *         description: Ticket not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ticket not found
 *       500:
 *         description: Internal server error
 */
router.put("/update-ticket/:id",TicketController.updateStatus);

/**
 * @swagger
 * /tickets/attendence-count/{id}:
 *   get:
 *     summary: Get attendance count by event or ticket group ID
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID to count attendance for
 *     responses:
 *       200:
 *         description: Attendance count retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   example: 42
 *       500:
 *         description: Internal server error
 */

router.get("/attendence-count/:id",TicketController.getAttendenceCount);

/**
 * @swagger
 * /tickets/findByAttendeeEventsByUserName/{username}:
 *   get:
 *     summary: Get paginated events attended by a specific username
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         description: Attendee's username
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of results per page
 *     responses:
 *       200:
 *         description: List of events attended by the user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 25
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
 *                     example:
 *                       eventId: "evt123"
 *                       eventName: "Music Concert"
 *                       date: "2025-08-01"
 *       500:
 *         description: Failed to find attendee
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Failed to find attendee
 *                 details:
 *                   type: string
 *                   example: Some error message
 */

router.get("/findByAttendeeEventByUserName/:username",TicketController.findByAttendeeEventByUserName);

/**
 * @swagger
 * /tickets/absent-count/{id}:
 *   get:
 *     summary: Get the count of absent attendees for a specific event
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Event or ticket group ID
 *     responses:
 *       200:
 *         description: Absent count retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   example: 18
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unexpected database error
 */

router.get("/absent-count/:id",TicketController.getAbsentCount);

/**
 * @swagger
 * /tickets/search-tickets:
 *   get:
 *     summary: Search upcoming events by username and/or title with pagination
 *     tags: [Tickets]
 *     parameters:
 *       - in: query
 *         name: username
 *         schema:
 *           type: string
 *         required: false
 *         description: Username of attendee (partial match)
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         required: false
 *         description: Title of the event (partial match)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         required: false
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         required: false
 *         description: Number of results per page
 *     responses:
 *       200:
 *         description: List of matching upcoming events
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
 *                     example:
 *                       eventId: "ev123"
 *                       eventName: "Tech Meetup 2025"
 *                       date: "2025-08-15"
 *                       organizer: "john_doe"
 *       500:
 *         description: Internal server error
 */

router.get("/search-tickets",TicketController.searchAllUpcomingEvents);

module.exports=router;