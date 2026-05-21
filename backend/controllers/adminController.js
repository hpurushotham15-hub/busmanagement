const bcrypt = require('bcrypt');
const pool = require('../config/db');
const { getStudents, getStudentById, createStudent, updateStudent, deleteStudent } = require('../models/studentModel');
const { getDrivers, getDriverById, createDriver, updateDriver, deleteDriver } = require('../models/driverModel');
const { getBuses, getBusById, createBus, updateBus, deleteBus } = require('../models/busModel');
const { getRoutes, getRouteById, createRoute, updateRoute, deleteRoute } = require('../models/routeModel');
const { getBusStops, getBusStopById, createBusStop, updateBusStop, deleteBusStop } = require('../models/busStopModel');
const { getPayments, getPaymentById, createPayment, updatePayment, deletePayment } = require('../models/paymentModel');
const { getAssignments, createAssignment, updateAssignment, deleteAssignment } = require('../models/assignmentModel');

async function dashboardStats(req, res) {
  const [counts] = await pool.execute(
    `SELECT
      (SELECT COUNT(*) FROM admins) AS admin_count,
      (SELECT COUNT(*) FROM students) AS student_count,
      (SELECT COUNT(*) FROM drivers) AS driver_count,
      (SELECT COUNT(*) FROM buses) AS bus_count,
      (SELECT COUNT(*) FROM routes) AS route_count,
      (SELECT COUNT(*) FROM payments WHERE status = 'pending') AS pending_payments`
  );

  const [occupancy] = await pool.execute(
    'SELECT b.bus_number, COUNT(s.id) AS assigned_students FROM buses b LEFT JOIN students s ON b.id = s.assigned_bus_id GROUP BY b.id ORDER BY assigned_students DESC'
  );

  res.json({ stats: counts[0], occupancy });
}

async function listStudents(req, res) {
  const students = await getStudents();
  res.json(students);
}

async function addStudent(req, res) {
  const student = req.body;
  if (!student.name || !student.email || !student.password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  student.password = await bcrypt.hash(student.password, 10);
  const id = await createStudent(student);
  res.status(201).json({ message: 'Student added', id });
}

async function editStudent(req, res) {
  const id = req.params.id;
  await updateStudent(id, req.body);
  res.json({ message: 'Student updated' });
}

async function removeStudent(req, res) {
  await deleteStudent(req.params.id);
  res.json({ message: 'Student deleted' });
}

async function listDrivers(req, res) {
  const drivers = await getDrivers();
  res.json(drivers);
}

async function addDriver(req, res) {
  const driver = req.body;
  if (!driver.name || !driver.email || !driver.password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  driver.password = await bcrypt.hash(driver.password, 10);
  const id = await createDriver(driver);
  res.status(201).json({ message: 'Driver added', id });
}

async function editDriver(req, res) {
  await updateDriver(req.params.id, req.body);
  res.json({ message: 'Driver updated' });
}

async function removeDriver(req, res) {
  await deleteDriver(req.params.id);
  res.json({ message: 'Driver deleted' });
}

async function listBuses(req, res) {
  const buses = await getBuses();
  res.json(buses);
}

async function addBus(req, res) {
  const id = await createBus(req.body);
  res.status(201).json({ message: 'Bus added', id });
}

async function editBus(req, res) {
  await updateBus(req.params.id, req.body);
  res.json({ message: 'Bus updated' });
}

async function removeBus(req, res) {
  await deleteBus(req.params.id);
  res.json({ message: 'Bus deleted' });
}

async function listRoutes(req, res) {
  const routes = await getRoutes();
  res.json(routes);
}

async function addRoute(req, res) {
  const id = await createRoute(req.body);
  res.status(201).json({ message: 'Route added', id });
}

async function editRoute(req, res) {
  await updateRoute(req.params.id, req.body);
  res.json({ message: 'Route updated' });
}

async function removeRoute(req, res) {
  await deleteRoute(req.params.id);
  res.json({ message: 'Route deleted' });
}

async function listStops(req, res) {
  const stops = await getBusStops();
  res.json(stops);
}

async function addStop(req, res) {
  const id = await createBusStop(req.body);
  res.status(201).json({ message: 'Bus stop added', id });
}

async function editStop(req, res) {
  await updateBusStop(req.params.id, req.body);
  res.json({ message: 'Bus stop updated' });
}

async function removeStop(req, res) {
  await deleteBusStop(req.params.id);
  res.json({ message: 'Bus stop deleted' });
}

async function listPayments(req, res) {
  const payments = await getPayments();
  res.json(payments);
}

async function addPayment(req, res) {
  const id = await createPayment(req.body);
  res.status(201).json({ message: 'Payment recorded', id });
}

async function editPayment(req, res) {
  await updatePayment(req.params.id, req.body);
  res.json({ message: 'Payment updated' });
}

async function removePayment(req, res) {
  await deletePayment(req.params.id);
  res.json({ message: 'Payment removed' });
}

async function listAssignments(req, res) {
  const assignments = await getAssignments();
  res.json(assignments);
}

async function addAssignment(req, res) {
  const id = await createAssignment(req.body);
  res.status(201).json({ message: 'Assignment created', id });
}

async function editAssignment(req, res) {
  await updateAssignment(req.params.id, req.body);
  res.json({ message: 'Assignment updated' });
}

async function removeAssignment(req, res) {
  await deleteAssignment(req.params.id);
  res.json({ message: 'Assignment removed' });
}

module.exports = {
  dashboardStats,
  listStudents,
  addStudent,
  editStudent,
  removeStudent,
  listDrivers,
  addDriver,
  editDriver,
  removeDriver,
  listBuses,
  addBus,
  editBus,
  removeBus,
  listRoutes,
  addRoute,
  editRoute,
  removeRoute,
  listStops,
  addStop,
  editStop,
  removeStop,
  listPayments,
  addPayment,
  editPayment,
  removePayment,
  listAssignments,
  addAssignment,
  editAssignment,
  removeAssignment,
};
