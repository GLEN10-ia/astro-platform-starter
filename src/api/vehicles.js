const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// All vehicle routes will require a user to be authenticated
router.use(isAuthenticated);

// GET /api/vehicles - Get all vehicles
router.get('/', async (req, res) => {
  try {
    const vehicles = await db.vehicles.findAll();
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving vehicles', error });
  }
});

// GET /api/vehicles/:id - Get a single vehicle by ID
router.get('/:id', async (req, res) => {
  try {
    const vehicle = await db.vehicles.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving vehicle', error });
  }
});

// POST /api/vehicles - Create a new vehicle (Admin only)
router.post('/', isAdmin, async (req, res) => {
  try {
    const { name, type, license_plate, maintenance_schedule } = req.body;
    if (!name || !type) {
      return res.status(400).json({ message: 'Name and type are required' });
    }
    const newVehicle = await db.vehicles.create({ name, type, license_plate, maintenance_schedule });
    res.status(201).json(newVehicle);
  } catch (error) {
    res.status(500).json({ message: 'Error creating vehicle', error });
  }
});

// PUT /api/vehicles/:id - Update a vehicle (Admin only)
router.put('/:id', isAdmin, async (req, res) => {
  try {
    const updatedVehicle = await db.vehicles.update(req.params.id, req.body);
    if (!updatedVehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json(updatedVehicle);
  } catch (error) {
    res.status(500).json({ message: 'Error updating vehicle', error });
  }
});

// DELETE /api/vehicles/:id - Delete a vehicle (Admin only)
router.delete('/:id', isAdmin, async (req, res) => {
  try {
    const deletedVehicle = await db.vehicles.remove(req.params.id);
    if (!deletedVehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.status(200).json({ message: 'Vehicle deleted successfully', vehicle: deletedVehicle });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting vehicle', error });
  }
});

module.exports = router;
