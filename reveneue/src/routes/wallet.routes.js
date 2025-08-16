const express = require("express");
const router = express.Router();
const walletController = require("../controllers/wallet.controller");


/**
 * @swagger
 * /wallet:  
 *   get:
 *     summary: Returns a hello message
 *     tags: [Wallet]
 *     responses:
 *       200:
 *         description: A hello message
 */
router.get('/', (req, res) => res.send('Hello World!'));

/**
 * @swagger
 * /wallet/get-wallets/{organizerUserName}:
 *   get:
 *     summary: Get paginated wallet data for a specific organizer
 *     tags: [Wallet]
 *     parameters:
 *       - in: path
 *         name: organizerUserName
 *         required: true
 *         schema:
 *           type: string
 *         example: johndoe
 *         description: Username of the organizer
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
 *         description: Number of items per page (default is 10)
 *     responses:
 *       200:
 *         description: Successfully retrieved wallets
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
 *                     properties:
 *                       walletId:
 *                         type: string
 *                         example: "wlt_12345"
 *                       balance:
 *                         type: number
 *                         example: 1500.75
 *                       currency:
 *                         type: string
 *                         example: "USD"
 *                       lastUpdated:
 *                         type: string
 *                         example: "2025-08-09T12:34:56Z"
 *       500:
 *         description: Server error
 */
router.get("/get-wallets/:organizerUserName", walletController.getWallets);

/**
 * @swagger
 * /wallet/add-wallet:
 *   post:
 *     summary: Add a new wallet entry
 *     tags: [Wallet]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - payer
 *               - organizerUserName
 *               - eventName
 *               - total
 *             properties:
 *               payer:
 *                 type: string
 *                 example: "Jane Doe"
 *               organizerUserName:
 *                 type: string
 *                 example: "johndoe"
 *               eventName:
 *                 type: string
 *                 example: "Tech Conference 2025"
 *               total:
 *                 type: number
 *                 example: 2500.75
 *     responses:
 *       201:
 *         description: Wallet entry created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 walletId:
 *                   type: string
 *                   example: "wlt_12345"
 *                 payer:
 *                   type: string
 *                   example: "Jane Doe"
 *                 organizerUserName:
 *                   type: string
 *                   example: "johndoe"
 *                 eventName:
 *                   type: string
 *                   example: "Tech Conference 2025"
 *                 total:
 *                   type: number
 *                   example: 2500.75
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2025-08-09T14:30:00Z"
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */
router.post("/add-wallet", walletController.addWallet);

module.exports = router;
