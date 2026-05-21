const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { listBuses, getBusDetails } = require('../controllers/busController');

router.use(protect);
router.get('/', listBuses);
router.get('/:id', getBusDetails);

module.exports = router;
