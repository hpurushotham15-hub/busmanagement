const pool = require('../config/db');

async function studentsByBus(req, res) {
  const [rows] = await pool.execute(
    `SELECT b.bus_number, COUNT(s.id) AS students_assigned
     FROM buses b
     LEFT JOIN students s ON b.id = s.assigned_bus_id
     GROUP BY b.id
     ORDER BY students_assigned DESC`
  );
  res.json(rows);
}

async function pendingFees(req, res) {
  const [rows] = await pool.execute(
    `SELECT s.name AS student_name, s.email, p.amount, p.payment_date
     FROM payments p
     JOIN students s ON p.student_id = s.id
     WHERE p.status = 'pending'
     ORDER BY p.payment_date DESC`
  );
  res.json(rows);
}

async function busOccupancy(req, res) {
  const [rows] = await pool.execute(
    `SELECT b.bus_number, b.capacity, COUNT(s.id) AS occupied
     FROM buses b
     LEFT JOIN students s ON b.id = s.assigned_bus_id
     GROUP BY b.id
     ORDER BY occupied DESC`
  );
  res.json(rows);
}

async function driverAssignments(req, res) {
  const [rows] = await pool.execute(
    `SELECT d.name AS driver_name, b.bus_number, r.route_name
     FROM drivers d
     LEFT JOIN buses b ON d.assigned_bus_id = b.id
     LEFT JOIN routes r ON b.route_id = r.id
     ORDER BY d.name`
  );
  res.json(rows);
}

module.exports = { studentsByBus, pendingFees, busOccupancy, driverAssignments };
