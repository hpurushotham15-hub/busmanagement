const { getPayments, getPaymentById } = require('../models/paymentModel');

async function listPayments(req, res) {
  const payments = await getPayments();
  res.json(payments);
}

async function getPaymentDetails(req, res) {
  const payment = await getPaymentById(req.params.id);
  if (!payment) {
    return res.status(404).json({ message: 'Payment not found' });
  }
  res.json(payment);
}

module.exports = { listPayments, getPaymentDetails };
