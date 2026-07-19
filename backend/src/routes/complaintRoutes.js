const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.post('/', authMiddleware, complaintController.submitComplaint);
router.get('/', [authMiddleware, adminMiddleware], complaintController.getAllComplaints);
router.put('/:id/resolve', [authMiddleware, adminMiddleware], complaintController.resolveComplaint);

module.exports = router;