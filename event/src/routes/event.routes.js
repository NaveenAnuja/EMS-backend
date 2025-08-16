const express = require('express');
const router = express.Router();
const EventController = require('../controllers/event.controller')
const multer = require("multer");

const upload = multer({
    limits: { fileSize: 50 * 1024 * 1024 }, 
});

/**
 * @swagger
 * /events:  
 *   get:
 *     summary: Returns a hello message
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: A hello message
 */
router.get('/', (req, res) => res.send('Hello World!'));
/**
 * @swagger
 * /events/get-all-approved-events:
 *   get:
 *     summary: Get all approved events (paginated)
 *     tags: [Events]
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
 *         description: Number of events per page
 *     responses:
 *       200:
 *         description: List of approved events
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 events:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: event_123
 *                       name:
 *                         type: string
 *                         example: Music Festival
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: 2025-08-01
 *                       status:
 *                         type: string
 *                         example: approved
 *                       organizer:
 *                         type: string
 *                         example: John Doe
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Database query failed
 */

router.get("/get-all-approved-events", EventController.filterEventsByApproved);

/**
 * @swagger
 * /events/create-event:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *               - description
 *               - tags
 *               - startDate
 *               - startTime
 *               - endTime
 *               - location
 *               - capacity
 *               - vipticketPrice
 *               - genaralticketPrice
 *               - username
 *               - banner
 *             properties:
 *               title:
 *                 type: string
 *                 example: Music Festival 2025
 *               type:
 *                 type: string
 *                 example: Concert
 *               description:
 *                 type: string
 *                 example: A full-day music event with multiple artists.
 *               tags:
 *                 type: string
 *                 example: music,festival,live
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: 2025-08-15
 *               startTime:
 *                 type: string
 *                 example: 15:00
 *               endTime:
 *                 type: string
 *                 example: 22:00
 *               location:
 *                 type: string
 *                 example: Colombo Grounds
 *               capacity:
 *                 type: integer
 *                 example: 500
 *               vipticketPrice:
 *                 type: number
 *                 example: 5000.00
 *               genaralticketPrice:
 *                 type: number
 *                 example: 2000.00
 *               username:
 *                 type: string
 *                 example: sayuru123
 *               banner:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Event created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Event created successfully
 *       400:
 *         description: No file uploaded
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: No file uploaded
 *       404:
 *         description: Event already created on this date
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Event already created on this date
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Database query failed
 */
router.post("/create-event", upload.single("banner"), EventController.createEvent);

/**
 * @swagger
 * /events/update-event:
 *   put:
 *     summary: Update an existing event
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - eventTitle
 *               - eventType
 *               - eventDescription
 *               - eventKeywords
 *               - eventStartDate
 *               - eventStartTime
 *               - eventEndTime
 *               - eventLocation
 *               - eventCapacity
 *               - vipticketPrice
 *               - genaralticketPrice
 *               - organizerName
 *             properties:
 *               id:
 *                 type: string
 *                 example: "event_123"
 *               eventTitle:
 *                 type: string
 *                 example: "Music Festival 2025"
 *               eventType:
 *                 type: string
 *                 example: "Concert"
 *               eventDescription:
 *                 type: string
 *                 example: "A full-day music event with multiple artists."
 *               eventKeywords:
 *                 type: string
 *                 example: "music,festival,live"
 *               eventStartDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-08-15"
 *               eventStartTime:
 *                 type: string
 *                 example: "15:00"
 *               eventEndTime:
 *                 type: string
 *                 example: "22:00"
 *               eventLocation:
 *                 type: string
 *                 example: "Colombo Grounds"
 *               eventCapacity:
 *                 type: integer
 *                 example: 500
 *               eventBanner:
 *                 type: string
 *                 example: "https://bucket.s3.amazonaws.com/uploads/12345_banner.png"
 *                 description: URL of the existing banner; ignored if file is uploaded
 *               vipticketPrice:
 *                 type: number
 *                 example: 5000.00
 *               genaralticketPrice:
 *                 type: number
 *                 example: 2000.00
 *               organizerName:
 *                 type: string
 *                 example: "sayuru123"
 *               banner:
 *                 type: string
 *                 format: binary
 *                 description: Optional new banner image file to upload
 *     responses:
 *       200:
 *         description: Event updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Event updated successfully
 *       400:
 *         description: Conflict error - Another event already created on this date
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Another event already created on this date
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Database query failed
 */

router.put("/update-event", upload.single("banner"), EventController.updateEvent);
/**
 * @swagger
 * /events/get-all-events:
 *   get:
 *     summary: Get all events (paginated)
 *     tags: [Events]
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
 *         description: Number of events per page
 *     responses:
 *       200:
 *         description: List of events
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 events:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: event_123
 *                       name:
 *                         type: string
 *                         example: Music Festival
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: 2025-08-01
 *                       status:
 *                         type: string
 *                         example: approved
 *                       organizer:
 *                         type: string
 *                         example: John Doe
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Database query failed
 */

router.get("/get-all-events", EventController.getAll);

/**
 * @swagger
 * /events/search-events-attndee:
 *   get:
 *     summary: Search upcoming events for attendee by title (paginated)
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Event title to search for (partial match)
 *         example: festival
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
 *         description: Number of events per page
 *     responses:
 *       200:
 *         description: List of upcoming events matching the title
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 events:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: event_123
 *                       name:
 *                         type: string
 *                         example: Music Festival
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: 2025-08-01
 *                       status:
 *                         type: string
 *                         example: approved
 *                       organizer:
 *                         type: string
 *                         example: John Doe
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Database query failed
 */

router.get("/search-events-attndee", EventController.searchAllEventsUpcomigForAttndee);
/**
 * @swagger
 * /events/search-events-organizer:
 *   get:
 *     summary: Search upcoming events by organizer username and title (paginated)
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: username
 *         schema:
 *           type: string
 *         required: true
 *         description: Organizer's username
 *         example: sayuru123
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Event title to search for (partial match)
 *         example: festival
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
 *         description: Number of events per page
 *     responses:
 *       200:
 *         description: List of upcoming events filtered by organizer and title
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 events:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: event_123
 *                       name:
 *                         type: string
 *                         example: Music Festival
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: 2025-08-01
 *                       status:
 *                         type: string
 *                         example: approved
 *                       organizer:
 *                         type: string
 *                         example: sayuru123
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Database query failed
 */
router.get('/search-events-organizer', EventController.searchAllUpcomingEventsByOragnizer);
/**
 * @swagger
 * /events/search-events-admin:
 *   get:
 *     summary: Search all events for admin by title (paginated)
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Event title to search for (partial match)
 *         example: festival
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
 *         description: Number of events per page
 *     responses:
 *       200:
 *         description: List of events matching the search criteria
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 events:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: event_123
 *                       name:
 *                         type: string
 *                         example: Music Festival
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: 2025-08-01
 *                       status:
 *                         type: string
 *                         example: approved
 *                       organizer:
 *                         type: string
 *                         example: John Doe
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Database query failed
 */

router.get("/search-events-admin", EventController.searchAllEventsForAdmin);

/**
 * @swagger
 * /events/approve/{id}:
 *   put:
 *     summary: Approve an event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the event to approve
 *         example: event_123
 *     responses:
 *       200:
 *         description: Event approved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Event approved
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Unknown error occurred
 */

router.put("/approve/:id", EventController.approve);

/**
 * @swagger
 * /events/reject/{id}:
 *   put:
 *     summary: Reject an event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the event to reject
 *         example: event_123
 *     responses:
 *       200:
 *         description: Event rejected successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Event rejected
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:             
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Unknown error occurred
 */
router.put("/reject/:id", EventController.reject);

/**
 * @swagger
 * /events/{userName}:
 *   get:
 *     summary: Get all events for a specific organizer
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         schema:
 *           type: string
 *         description: The username of the organizer
 *         example: john_doe
 *     responses:
 *       200:
 *         description: Events found for the organizer
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: event_123
 *                   title:
 *                     type: string
 *                     example: Tech Conference 2025
 *                   organizer:
 *                     type: string
 *                     example: john_doe
 *       404:
 *         description: No events found for this organizer
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: No events found for this organizer
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Unknown error occurred
 */
router.get("/:userName", EventController.findByOrganizerUserName);

/**
 * @swagger
 * /events/update-available-sheets/{id}:
 *   put:
 *     summary: Update available sheets for a specific event
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the event
 *         schema:
 *           type: string
 *           example: 64c9f23e9e7a9b12d4e0c345
 *     responses:
 *       200:
 *         description: Available sheets updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Available sheets updated successfully
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 */

router.put("/update-available-sheets/:id", EventController.updateAvaialbleSheets);

/**
 * @swagger
 * /events/get-ongoing-event-by-organizer/{userName}:
 *   get:
 *     summary: Get ongoing events filtered by organizer username
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: userName
 *         required: true
 *         description: Username of the organizer
 *         schema:
 *           type: string
 *           example: johndoe123
 *     responses:
 *       200:
 *         description: List of ongoing events or message if none found
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: No events found for this organizer
 *                 - type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: 64c9f23e9e7a9b12d4e0c345
 *                       name:
 *                         type: string
 *                         example: Tech Conference 2025
 *                       date:
 *                         type: string
 *                         format: date
 *                         example: 2025-08-15
 *                       organizer:
 *                         type: string
 *                         example: johndoe123
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Internal Server Error
 *                 message:
 *                   type: string
 *                   example: Something went wrong while fetching events
 */

router.get("/get-ongoing-event-by-organizer/:userName", EventController.getOngoingEventFilterByOrganizer);


module.exports = router;
