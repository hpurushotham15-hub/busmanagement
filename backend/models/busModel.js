const pool = require('../config/db');

async function getBuses() {
  const [rows] = await pool.execute('SELECT * FROM buses ORDER BY bus_number');
  return rows;
}

async function getBusById(id) {
  const [rows] = await pool.execute('SELECT * FROM buses WHERE id = ?', [id]);
  return rows[0];
}

async function createBus(bus) {
  const [result] = await pool.execute(
    'INSERT INTO buses (bus_number, capacity, route_id, driver_id, status) VALUES (?, ?, ?, ?, ?)',
    [bus.bus_number, bus.capacity, bus.route_id, bus.driver_id, bus.status]
  );
  return result.insertId;
}

async function updateBus(id, bus) {
  await pool.execute(
    'UPDATE buses SET bus_number = ?, capacity = ?, route_id = ?, driver_id = ?, status = ? WHERE id = ?',
    [bus.bus_number, bus.capacity, bus.route_id, bus.driver_id, bus.status, id]
  );
}

async function deleteBus(id) {
  await pool.execute('DELETE FROM buses WHERE id = ?', [id]);
}

module.exports = { getBuses, getBusById, createBus, updateBus, deleteBus };
