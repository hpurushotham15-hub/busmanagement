const pool = require('../config/db');

async function getDriverProfile(req, res) {
  const driverId = req.user.id;
  const [rows] = await pool.execute(
    `SELECT d.id, d.name, d.email, d.phone, d.license_number, d.assigned_bus_id,
      b.bus_number, r.route_name, r.start_point, r.end_point
     FROM drivers d
     LEFT JOIN buses b ON d.assigned_bus_id = b.id
     LEFT JOIN routes r ON b.route_id = r.id
     WHERE d.id = ?`,
    [driverId]
  );

  if (!rows[0]) {
    return res.status(404).json({ message: 'Driver not found' });
  }

  res.json(rows[0]);
}

async function getAssignedStudents(req, res) {
  const driverId = req.user.id;
  const [rows] = await pool.execute(
    `SELECT s.id, s.name, s.email, s.class, s.contact, b.bus_number
     FROM students s
     LEFT JOIN buses b ON s.assigned_bus_id = b.id
     LEFT JOIN drivers d ON b.driver_id = d.id
     WHERE d.id = ?`,
    [driverId]
  );

  res.json(rows);
}

async function updateTripStatus(req, res) {
  const driverId = req.user.id;
  const { bus_id, route_id, status, notes } = req.body;
  if (!bus_id || !route_id || !status) {
    return res.status(400).json({ message: 'bus_id, route_id, status are required' });
  }

  await pool.execute(
    'INSERT INTO trip_status (bus_id, driver_id, route_id, status, trip_date, notes) VALUES (?, ?, ?, ?, ?, ?)',
    [bus_id, driverId, route_id, status, new Date(), notes || '']
  );

  res.json({ message: 'Trip status updated' });
}

module.exports = { getDriverProfile, getAssignedStudents, updateTripStatus };
