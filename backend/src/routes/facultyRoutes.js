const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', authMiddleware, facultyController.getDirectory);
router.post('/', [authMiddleware, adminMiddleware], facultyController.addFaculty);
router.delete('/:id', [authMiddleware, adminMiddleware], facultyController.removeFaculty);

module.exports = router;