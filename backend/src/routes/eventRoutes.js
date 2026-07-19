const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', authMiddleware, eventController.getAllEvents);
router.post('/', [authMiddleware, adminMiddleware], eventController.createEvent);
router.delete('/:id', [authMiddleware, adminMiddleware], eventController.deleteEvent);

module.exports = router;