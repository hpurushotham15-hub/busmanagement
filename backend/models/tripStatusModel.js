const pool = require('../config/db');

async function getTripStatus() {
  const [rows] = await pool.execute('SELECT trip_status.*, buses.bus_number, drivers.name AS driver_name FROM trip_status LEFT JOIN buses ON trip_status.bus_id = buses.id LEFT JOIN drivers ON trip_status.driver_id = drivers.id ORDER BY trip_date DESC');
  return rows;
}

async function getTripStatusById(id) {
  const [rows] = await pool.execute('SELECT * FROM trip_status WHERE id = ?', [id]);
  return rows[0];
}

async function createTripStatus(trip) {
  const [result] = await pool.execute(
    'INSERT INTO trip_status (bus_id, driver_id, route_id, status, trip_date, notes) VALUES (?, ?, ?, ?, ?, ?)',
    [trip.bus_id, trip.driver_id, trip.route_id, trip.status, trip.trip_date, trip.notes]
  );
  return result.insertId;
}

async function updateTripStatus(id, trip) {
  await pool.execute(
    'UPDATE trip_status SET status = ?, notes = ? WHERE id = ?',
    [trip.status, trip.notes, id]
  );
}

module.exports = { getTripStatus, getTripStatusById, createTripStatus, updateTripStatus };
