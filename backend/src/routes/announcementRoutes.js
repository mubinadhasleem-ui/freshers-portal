const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcementController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', authMiddleware, announcementController.getAnnouncements);
router.post('/', [authMiddleware, adminMiddleware], announcementController.postAnnouncement);
router.delete('/:id', [authMiddleware, adminMiddleware], announcementController.removeAnnouncement);

module.exports = router;