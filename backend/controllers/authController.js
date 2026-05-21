const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { findAdminByEmail, createAdmin } = require('../models/adminModel');

async function login(req, res) {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ message: 'Please provide email, password and role' });
  }

  let user = null;
  if (role === 'admin') {
    user = await findAdminByEmail(email);
  } else if (role === 'student') {
    const [rows] = await pool.execute('SELECT * FROM students WHERE email = ?', [email]);
    user = rows[0];
  } else if (role === 'driver') {
    const [rows] = await pool.execute('SELECT * FROM drivers WHERE email = ?', [email]);
    user = rows[0];
  }

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role } });
}

async function registerAdmin(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please fill all required fields' });
  }

  const existingAdmin = await findAdminByEmail(email);
  if (existingAdmin) {
    return res.status(400).json({ message: 'Admin email already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const id = await createAdmin({ name, email, password: hashedPassword });
  res.status(201).json({ message: 'Admin created', id });
}

module.exports = { login, registerAdmin };
