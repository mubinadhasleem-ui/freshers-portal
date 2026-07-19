const express = require('express');
const router = express.Router();
const resourceController = require('../controllers/resourceController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', authMiddleware, resourceController.getResources);
router.post('/', [authMiddleware, adminMiddleware], resourceController.uploadResource);
router.delete('/:id', [authMiddleware, adminMiddleware], resourceController.deleteResource);

module.exports = router;