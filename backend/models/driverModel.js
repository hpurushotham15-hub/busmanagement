const pool = require('../config/db');

async function getDrivers() {
  const [rows] = await pool.execute('SELECT * FROM drivers ORDER BY name');
  return rows;
}

async function getDriverById(id) {
  const [rows] = await pool.execute('SELECT * FROM drivers WHERE id = ?', [id]);
  return rows[0];
}

async function createDriver(driver) {
  const [result] = await pool.execute(
    'INSERT INTO drivers (name, email, password, phone, license_number, assigned_bus_id, role) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [driver.name, driver.email, driver.password, driver.phone, driver.license_number, driver.assigned_bus_id, 'driver']
  );
  return result.insertId;
}

async function updateDriver(id, driver) {
  await pool.execute(
    'UPDATE drivers SET name = ?, email = ?, phone = ?, license_number = ?, assigned_bus_id = ? WHERE id = ?',
    [driver.name, driver.email, driver.phone, driver.license_number, driver.assigned_bus_id, id]
  );
}

async function deleteDriver(id) {
  await pool.execute('DELETE FROM drivers WHERE id = ?', [id]);
}

module.exports = { getDrivers, getDriverById, createDriver, updateDriver, deleteDriver };
