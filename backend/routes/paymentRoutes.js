const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { listPayments, getPaymentDetails } = require('../controllers/paymentController');

router.use(protect);
router.get('/', listPayments);
router.get('/:id', getPaymentDetails);

module.exports = router;
