const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');

router.use(protect, authorize('admin'));
router.get('/dashboard', adminController.dashboardStats);

router.get('/students', adminController.listStudents);
router.post('/students', adminController.addStudent);
router.put('/students/:id', adminController.editStudent);
router.delete('/students/:id', adminController.removeStudent);

router.get('/drivers', adminController.listDrivers);
router.post('/drivers', adminController.addDriver);
router.put('/drivers/:id', adminController.editDriver);
router.delete('/drivers/:id', adminController.removeDriver);

router.get('/buses', adminController.listBuses);
router.post('/buses', adminController.addBus);
router.put('/buses/:id', adminController.editBus);
router.delete('/buses/:id', adminController.removeBus);

router.get('/routes', adminController.listRoutes);
router.post('/routes', adminController.addRoute);
router.put('/routes/:id', adminController.editRoute);
router.delete('/routes/:id', adminController.removeRoute);

router.get('/stops', adminController.listStops);
router.post('/stops', adminController.addStop);
router.put('/stops/:id', adminController.editStop);
router.delete('/stops/:id', adminController.removeStop);

router.get('/payments', adminController.listPayments);
router.post('/payments', adminController.addPayment);
router.put('/payments/:id', adminController.editPayment);
router.delete('/payments/:id', adminController.removePayment);

router.get('/assignments', adminController.listAssignments);
router.post('/assignments', adminController.addAssignment);
router.put('/assignments/:id', adminController.editAssignment);
router.delete('/assignments/:id', adminController.removeAssignment);

module.exports = router;
