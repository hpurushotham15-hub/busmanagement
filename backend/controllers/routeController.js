const { getRoutes, getRouteById } = require('../models/routeModel');

async function listRoutes(req, res) {
  const routes = await getRoutes();
  res.json(routes);
}

async function getRouteDetails(req, res) {
  const route = await getRouteById(req.params.id);
  if (!route) {
    return res.status(404).json({ message: 'Route not found' });
  }
  res.json(route);
}

module.exports = { listRoutes, getRouteDetails };
