const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const reportController = require('../controllers/reportController');

router.use(protect, authorize('admin'));
router.get('/students-by-bus', reportController.studentsByBus);
router.get('/pending-fees', reportController.pendingFees);
router.get('/bus-occupancy', reportController.busOccupancy);
router.get('/driver-assignments', reportController.driverAssignments);

module.exports = router;
