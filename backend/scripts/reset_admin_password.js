const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const bcrypt = require('bcrypt');
const pool = require('../config/db');

const [,, email, newPassword] = process.argv;

if (!email || !newPassword) {
  console.error('Usage: node reset_admin_password.js <email> <newPassword>');
  process.exit(1);
}

(async () => {
  try {
    const hash = await bcrypt.hash(newPassword, 10);
    const [res] = await pool.execute('UPDATE admins SET password = ? WHERE email = ?', [hash, email]);
    if (res.affectedRows === 0) {
      const [ins] = await pool.execute('INSERT INTO admins (name, email, password, role) VALUES (?, ?, ?, ?)', ['Auto Admin', email, hash, 'admin']);
      console.log('Inserted new admin with id', ins.insertId);
    } else {
      console.log('Updated password for', email);
    }
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message || err);
    process.exit(1);
  }
})();
