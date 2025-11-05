const express = require('express');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

// Protected route: Add vehicle (only owner)
router.post('/add', verifyToken, authorizeRoles('owner'), async (req, res) => {
  try {
    const { make, model, year, licensePlate, capacity, type } = req.body;

    // Here you would typically save to a Vehicle model
    // For demonstration, we'll just return success
    const vehicleData = {
      make,
      model,
      year,
      licensePlate,
      capacity,
      type,
      ownerId: req.user._id,
      ownerEmail: req.user.email
    };

    res.status(201).json({
      success: true,
      message: 'Vehicle added successfully',
      data: vehicleData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding vehicle',
      error: error.message
    });
  }
});

// Get vehicles (owner can see their vehicles, admin can see all)
router.get('/', verifyToken, authorizeRoles('owner', 'admin'), async (req, res) => {
  try {
    let message = '';
    let data = [];

    if (req.user.role === 'admin') {
      message = 'All vehicles retrieved successfully (admin view)';
      // In real implementation, fetch all vehicles
      data = [
        { id: 1, make: 'Toyota', model: 'Camry', ownerId: 'owner1' },
        { id: 2, make: 'Honda', model: 'Civic', ownerId: 'owner2' }
      ];
    } else if (req.user.role === 'owner') {
      message = 'Your vehicles retrieved successfully';
      // In real implementation, fetch vehicles where ownerId = req.user._id
      data = [
        { id: 1, make: 'Toyota', model: 'Camry', ownerId: req.user._id }
      ];
    }

    res.json({
      success: true,
      message,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving vehicles',
      error: error.message
    });
  }
});

// Update vehicle (only owner of the vehicle)
router.put('/:id', verifyToken, authorizeRoles('owner'), async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // In real implementation, check if the vehicle belongs to the current owner
    // const vehicle = await Vehicle.findOne({ _id: id, ownerId: req.user._id });
    
    res.json({
      success: true,
      message: 'Vehicle updated successfully',
      data: {
        id,
        ...updates,
        ownerId: req.user._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating vehicle',
      error: error.message
    });
  }
});

// Delete vehicle (only owner of the vehicle or admin)
router.delete('/:id', verifyToken, authorizeRoles('owner', 'admin'), async (req, res) => {
  try {
    const { id } = req.params;

    // In real implementation, check ownership for non-admin users
    if (req.user.role === 'owner') {
      // Check if vehicle belongs to this owner
      // const vehicle = await Vehicle.findOne({ _id: id, ownerId: req.user._id });
      // if (!vehicle) return res.status(404).json({ message: 'Vehicle not found or not owned by you' });
    }

    res.json({
      success: true,
      message: 'Vehicle deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting vehicle',
      error: error.message
    });
  }
});

module.exports = router;