const express = require('express');
const router = express.Router();
const scholarshipController = require('../controllers/scholarshipController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', authMiddleware, scholarshipController.getScholarships);
router.post('/', [authMiddleware, adminMiddleware], scholarshipController.addScholarship);

module.exports = router;