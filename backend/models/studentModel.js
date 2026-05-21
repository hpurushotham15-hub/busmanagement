const pool = require('../config/db');

async function getStudents() {
  const [rows] = await pool.execute('SELECT * FROM students ORDER BY name');
  return rows;
}

async function getStudentById(id) {
  const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [id]);
  return rows[0];
}

async function createStudent(student) {
  const [result] = await pool.execute(
    'INSERT INTO students (name, email, password, class, contact, assigned_bus_id, assigned_stop_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [student.name, student.email, student.password, student.class, student.contact, student.assigned_bus_id, student.assigned_stop_id]
  );
  return result.insertId;
}

async function updateStudent(id, student) {
  await pool.execute(
    'UPDATE students SET name = ?, email = ?, class = ?, contact = ?, assigned_bus_id = ?, assigned_stop_id = ? WHERE id = ?',
    [student.name, student.email, student.class, student.contact, student.assigned_bus_id, student.assigned_stop_id, id]
  );
}

async function deleteStudent(id) {
  await pool.execute('DELETE FROM students WHERE id = ?', [id]);
}

module.exports = { getStudents, getStudentById, createStudent, updateStudent, deleteStudent };
