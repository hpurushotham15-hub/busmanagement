const pool = require('../config/db');

async function getPayments() {
  const [rows] = await pool.execute('SELECT payments.*, students.name AS student_name, buses.bus_number FROM payments LEFT JOIN students ON payments.student_id = students.id LEFT JOIN buses ON payments.bus_id = buses.id ORDER BY payments.payment_date DESC');
  return rows;
}

async function getPaymentById(id) {
  const [rows] = await pool.execute('SELECT * FROM payments WHERE id = ?', [id]);
  return rows[0];
}

async function createPayment(payment) {
  const [result] = await pool.execute(
    'INSERT INTO payments (student_id, bus_id, amount, status, payment_date) VALUES (?, ?, ?, ?, ?)',
    [payment.student_id, payment.bus_id, payment.amount, payment.status, payment.payment_date]
  );
  return result.insertId;
}

async function updatePayment(id, payment) {
  await pool.execute(
    'UPDATE payments SET student_id = ?, bus_id = ?, amount = ?, status = ?, payment_date = ? WHERE id = ?',
    [payment.student_id, payment.bus_id, payment.amount, payment.status, payment.payment_date, id]
  );
}

async function deletePayment(id) {
  await pool.execute('DELETE FROM payments WHERE id = ?', [id]);
}

module.exports = { getPayments, getPaymentById, createPayment, updatePayment, deletePayment };
