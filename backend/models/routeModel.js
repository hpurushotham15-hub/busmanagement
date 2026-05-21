const pool = require('../config/db');

async function getRoutes() {
  const [rows] = await pool.execute('SELECT * FROM routes ORDER BY route_name');
  return rows;
}

async function getRouteById(id) {
  const [rows] = await pool.execute('SELECT * FROM routes WHERE id = ?', [id]);
  return rows[0];
}

async function createRoute(route) {
  const [result] = await pool.execute(
    'INSERT INTO routes (route_name, start_point, end_point, estimated_time, fare) VALUES (?, ?, ?, ?, ?)',
    [route.route_name, route.start_point, route.end_point, route.estimated_time, route.fare]
  );
  return result.insertId;
}

async function updateRoute(id, route) {
  await pool.execute(
    'UPDATE routes SET route_name = ?, start_point = ?, end_point = ?, estimated_time = ?, fare = ? WHERE id = ?',
    [route.route_name, route.start_point, route.end_point, route.estimated_time, route.fare, id]
  );
}

async function deleteRoute(id) {
  await pool.execute('DELETE FROM routes WHERE id = ?', [id]);
}

module.exports = { getRoutes, getRouteById, createRoute, updateRoute, deleteRoute };
