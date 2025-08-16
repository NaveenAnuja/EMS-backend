const express = require('express');
const router = express.Router();
const controller = require('../controllers/revenue.controller'); 


/**
 * @swagger
 * /revenue:  
 *   get:
 *     summary: Returns a hello message
 *     tags: [Revenue]
 *     responses:
 *       200:
 *         description: A hello message
 */
router.get('/', (req, res) => res.send('Hello World!'));

/**
 * @swagger
 * /revenue/get-revenue:
 *   get:
 *     summary: Get paginated revenue records
 *     tags: [Revenue]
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
 *         description: Number of records per page (default is 10)
 *     responses:
 *       200:
 *         description: Successfully retrieved revenue data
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
 *                         type: string
 *                         example: "rev_12345"
 *                       eventName:
 *                         type: string
 *                         example: "Tech Conference 2025"
 *                       amount:
 *                         type: number
 *                         example: 5000.75
 *                       currency:
 *                         type: string
 *                         example: "USD"
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: "2025-08-09"
 *       500:
 *         description: Server error
 */
router.get('/get-revenue', controller.getRevenue);

/**
 * @swagger
 * /revenue/create-initial:
 *   post:
 *     summary: Create an initial revenue record
 *     tags: [Revenue]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               eventId:
 *                 type: string
 *                 example: "evt_12345"
 *               eventName:
 *                 type: string
 *                 example: "Tech Conference 2025"
 *               organizerUserName:
 *                 type: string
 *                 example: "johndoe"
 *               amount:
 *                 type: number
 *                 example: 5000.75
 *               currency:
 *                 type: string
 *                 example: "USD"
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-08-09"
 *     responses:
 *       201:
 *         description: Revenue record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "rev_12345"
 *                 eventId:
 *                   type: string
 *                   example: "evt_12345"
 *                 eventName:
 *                   type: string
 *                   example: "Tech Conference 2025"
 *                 organizerUserName:
 *                   type: string
 *                   example: "johndoe"
 *                 amount:
 *                   type: number
 *                   example: 5000.75
 *                 currency:
 *                   type: string
 *                   example: "USD"
 *                 date:
 *                   type: string
 *                   format: date
 *                   example: "2025-08-09"
 *       500:
 *         description: Server error
 */
router.post('/create-initial', controller.createInitialRevenue);

/**
 * @swagger
 * /revenue/update-when-ticket-bought:
 *   post:
 *     summary: Update revenue when a ticket is bought
 *     tags: [Revenue]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - organizerUserName
 *               - revenue
 *             properties:
 *               organizerUserName:
 *                 type: string
 *                 example: "johndoe"
 *               revenue:
 *                 type: number
 *                 example: 1500.50
 *     responses:
 *       200:
 *         description: Revenue updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 organizerUserName:
 *                   type: string
 *                   example: "johndoe"
 *                 totalRevenue:
 *                   type: number
 *                   example: 12500.75
 *       500:
 *         description: Server error
 */
router.put('/update-ticket-bought', controller.updateRevenueWhenTicketBought);

/**
 * @swagger
 * /revenue/search-revenue:
 *   get:
 *     summary: Search revenue records by organizer username
 *     tags: [Revenue]
 *     parameters:
 *       - in: query
 *         name: OrganizerUserName
 *         required: true
 *         schema:
 *           type: string
 *         example: johndoe
 *         description: Username of the organizer to search revenues for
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
 *         description: Number of records per page (default is 10)
 *     responses:
 *       200:
 *         description: Successfully retrieved revenue records
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 5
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
 *                         type: string
 *                         example: "rev_12345"
 *                       eventName:
 *                         type: string
 *                         example: "Tech Conference 2025"
 *                       amount:
 *                         type: number
 *                         example: 3000.50
 *                       currency:
 *                         type: string
 *                         example: "USD"
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: "2025-08-09"
 *       500:
 *         description: Server error
 */

router.get('/search-revenue', controller.searchRevenue);


module.exports = router;
