const pool = require('../config/db');

async function getBusStops() {
  const [rows] = await pool.execute('SELECT * FROM bus_stops ORDER BY stop_name');
  return rows;
}

async function getBusStopById(id) {
  const [rows] = await pool.execute('SELECT * FROM bus_stops WHERE id = ?', [id]);
  return rows[0];
}

async function createBusStop(stop) {
  const [result] = await pool.execute(
    'INSERT INTO bus_stops (stop_name, route_id, stop_time, sequence_order) VALUES (?, ?, ?, ?)',
    [stop.stop_name, stop.route_id, stop.stop_time, stop.sequence_order]
  );
  return result.insertId;
}

async function updateBusStop(id, stop) {
  await pool.execute(
    'UPDATE bus_stops SET stop_name = ?, route_id = ?, stop_time = ?, sequence_order = ? WHERE id = ?',
    [stop.stop_name, stop.route_id, stop.stop_time, stop.sequence_order, id]
  );
}

async function deleteBusStop(id) {
  await pool.execute('DELETE FROM bus_stops WHERE id = ?', [id]);
}

module.exports = { getBusStops, getBusStopById, createBusStop, updateBusStop, deleteBusStop };
