const express = require('express');
const router = express.Router();
const geminiController = require('../controllers/geminiController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/chat', geminiController.handleChat);

module.exports = router;