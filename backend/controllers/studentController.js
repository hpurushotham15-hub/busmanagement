const pool = require('../config/db');

async function getStudentProfile(req, res) {
  const studentId = req.user.id;
  const [rows] = await pool.execute(
    `SELECT s.id, s.name, s.email, s.class, s.contact, s.assigned_bus_id, s.assigned_stop_id,
      b.bus_number, b.capacity, r.route_name, r.start_point, r.end_point, d.name AS driver_name,
      st.stop_name, st.stop_time
     FROM students s
     LEFT JOIN buses b ON s.assigned_bus_id = b.id
     LEFT JOIN routes r ON b.route_id = r.id
     LEFT JOIN drivers d ON b.driver_id = d.id
     LEFT JOIN bus_stops st ON s.assigned_stop_id = st.id
     WHERE s.id = ?`,
    [studentId]
  );

  if (!rows[0]) {
    return res.status(404).json({ message: 'Student not found' });
  }

  res.json(rows[0]);
}

async function getStudentPayments(req, res) {
  const studentId = req.user.id;
  const [rows] = await pool.execute(
    'SELECT * FROM payments WHERE student_id = ? ORDER BY payment_date DESC',
    [studentId]
  );
  res.json(rows);
}

module.exports = { getStudentProfile, getStudentPayments };
