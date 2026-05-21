const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { listRoutes, getRouteDetails } = require('../controllers/routeController');

router.use(protect);
router.get('/', listRoutes);
router.get('/:id', getRouteDetails);

module.exports = router;
