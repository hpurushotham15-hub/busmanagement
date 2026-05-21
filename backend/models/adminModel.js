const pool = require('../config/db');

async function findAdminByEmail(email) {
  const [rows] = await pool.execute('SELECT * FROM admins WHERE email = ?', [email]);
  return rows[0];
}

async function findAdminById(id) {
  const [rows] = await pool.execute('SELECT * FROM admins WHERE id = ?', [id]);
  return rows[0];
}

async function createAdmin({ name, email, password }) {
  const [result] = await pool.execute(
    'INSERT INTO admins (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, password, 'admin']
  );
  return result.insertId;
}

module.exports = { findAdminByEmail, findAdminById, createAdmin };
