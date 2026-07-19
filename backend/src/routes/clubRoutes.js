const express = require('express');
const router = express.Router();
const clubController = require('../controllers/clubController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', authMiddleware, clubController.getAllClubs);
router.post('/', [authMiddleware, adminMiddleware], clubController.createClub);
router.delete('/:id', [authMiddleware, adminMiddleware], clubController.deleteClub);

module.exports = router;