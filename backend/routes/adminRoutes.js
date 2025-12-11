const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const adminAuth = [authenticateToken, authorizeRoles('system_admin')];

router.post('/users', adminAuth, adminController.addUser); // Add User
router.post('/stores', adminAuth, adminController.addStore); // Add Store
router.get('/dashboard', adminAuth, adminController.getDashboardStats);
router.get('/users', adminAuth, adminController.getUsers);
router.get('/stores', adminAuth, adminController.getStores);

module.exports = router;
