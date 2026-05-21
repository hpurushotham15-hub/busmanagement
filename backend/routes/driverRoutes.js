const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getDriverProfile, getAssignedStudents, updateTripStatus } = require('../controllers/driverController');

router.use(protect, authorize('driver'));
router.get('/profile', getDriverProfile);
router.get('/students', getAssignedStudents);
router.post('/trip-status', updateTripStatus);

module.exports = router;
