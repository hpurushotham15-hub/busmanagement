const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getStudentProfile, getStudentPayments } = require('../controllers/studentController');

router.use(protect, authorize('student'));
router.get('/profile', getStudentProfile);
router.get('/payments', getStudentPayments);

module.exports = router;
