const express = require('express');
const router = express.Router();
const { shortenUrl, getUserUrls, getDashboardStats } = require('../controllers/urlController');
const { protect } = require('../middleware/authMiddleware');

// Public route for shortening
router.post('/shorten', shortenUrl);

// Protected routes
router.get('/', protect, getUserUrls);
router.get('/stats', protect, getDashboardStats);

module.exports = router;
