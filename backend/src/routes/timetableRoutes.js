const express = require('express');
const router = express.Router();
const timetableController = require('../controllers/timetableController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/:batch', authMiddleware, timetableController.getTimetableByBatch);
router.post('/update', [authMiddleware, adminMiddleware], timetableController.updateTimetable);

module.exports = router;