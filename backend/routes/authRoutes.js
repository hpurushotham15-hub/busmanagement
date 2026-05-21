const express = require('express');
const router = express.Router();
const { login, registerAdmin } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/login', login);
router.post('/register', protect, authorize('admin'), registerAdmin);

module.exports = router;
