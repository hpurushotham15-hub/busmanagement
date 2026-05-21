const { getBuses, getBusById } = require('../models/busModel');

async function listBuses(req, res) {
  const buses = await getBuses();
  res.json(buses);
}

async function getBusDetails(req, res) {
  const bus = await getBusById(req.params.id);
  if (!bus) {
    return res.status(404).json({ message: 'Bus not found' });
  }
  res.json(bus);
}

module.exports = { listBuses, getBusDetails };
