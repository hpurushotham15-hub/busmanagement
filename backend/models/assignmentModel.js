const pool = require('../config/db');

async function getAssignments() {
  const [rows] = await pool.execute(
    'SELECT assignments.*, students.name AS student_name, buses.bus_number, drivers.name AS driver_name FROM assignments LEFT JOIN students ON assignments.student_id = students.id LEFT JOIN buses ON assignments.bus_id = buses.id LEFT JOIN drivers ON assignments.driver_id = drivers.id ORDER BY assignments.created_at DESC'
  );
  return rows;
}

async function getAssignmentById(id) {
  const [rows] = await pool.execute('SELECT * FROM assignments WHERE id = ?', [id]);
  return rows[0];
}

async function createAssignment(assignment) {
  const [result] = await pool.execute(
    'INSERT INTO assignments (student_id, bus_id, driver_id) VALUES (?, ?, ?)',
    [assignment.student_id, assignment.bus_id, assignment.driver_id]
  );
  return result.insertId;
}

async function updateAssignment(id, assignment) {
  await pool.execute(
    'UPDATE assignments SET student_id = ?, bus_id = ?, driver_id = ? WHERE id = ?',
    [assignment.student_id, assignment.bus_id, assignment.driver_id, id]
  );
}

async function deleteAssignment(id) {
  await pool.execute('DELETE FROM assignments WHERE id = ?', [id]);
}

module.exports = { getAssignments, getAssignmentById, createAssignment, updateAssignment, deleteAssignment };
