const pool = require('../config/db');

async function getBuses() {
  const [rows] = await pool.execute(
    `SELECT b.*, r.route_name, d.name AS driver_name
     FROM buses b
     LEFT JOIN routes r ON b.route_id = r.id
     LEFT JOIN drivers d ON b.driver_id = d.id
     ORDER BY b.bus_number`
  );
  return rows;
}

async function getBusById(id) {
  const [rows] = await pool.execute(
    `SELECT b.*, r.route_name, d.name AS driver_name
     FROM buses b
     LEFT JOIN routes r ON b.route_id = r.id
     LEFT JOIN drivers d ON b.driver_id = d.id
     WHERE b.id = ?`,
    [id]
  );
  return rows[0];
}

async function createBus(bus) {
  const [result] = await pool.execute(
    'INSERT INTO buses (bus_number, capacity, route_id, driver_id, registration_number, bus_model, manufacturer, manufactured_year, insurance_company, insurance_policy_number, insurance_expiry, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      bus.bus_number,
      bus.capacity,
      bus.route_id,
      bus.driver_id,
      bus.registration_number,
      bus.bus_model,
      bus.manufacturer,
      bus.manufactured_year,
      bus.insurance_company,
      bus.insurance_policy_number,
      bus.insurance_expiry,
      bus.status,
    ]
  );
  return result.insertId;
}

async function updateBus(id, bus) {
  await pool.execute(
    'UPDATE buses SET bus_number = ?, capacity = ?, route_id = ?, driver_id = ?, registration_number = ?, bus_model = ?, manufacturer = ?, manufactured_year = ?, insurance_company = ?, insurance_policy_number = ?, insurance_expiry = ?, status = ? WHERE id = ?',
    [
      bus.bus_number,
      bus.capacity,
      bus.route_id,
      bus.driver_id,
      bus.registration_number,
      bus.bus_model,
      bus.manufacturer,
      bus.manufactured_year,
      bus.insurance_company,
      bus.insurance_policy_number,
      bus.insurance_expiry,
      bus.status,
      id,
    ]
  );
}

async function deleteBus(id) {
  await pool.execute('DELETE FROM buses WHERE id = ?', [id]);
}

module.exports = { getBuses, getBusById, createBus, updateBus, deleteBus };
