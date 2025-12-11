const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const ratingController = require('../controllers/ratingController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// Public/User Routes
router.get('/', authenticateToken, storeController.listStores); // List all stores (with checking user rating)
router.post('/rating', authenticateToken, ratingController.submitRating); // Submit/Edit rating

// Owner Routes
router.get('/my-store', authenticateToken, authorizeRoles('store_owner'), storeController.getMyStore);

module.exports = router;
