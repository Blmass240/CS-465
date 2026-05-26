const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// GET all trips  ⭐ REQUIRED
router.get('/trips', tripsController.tripsList);

// GET one trip by code ⭐ REQUIRED
router.get('/trips/:tripCode', tripsController.tripsFindCode);

// POST add trip
router.post('/trips', tripsController.addTrip);

// PUT update trip
router.put('/trips/:tripCode', tripsController.updateTrip);

module.exports = router;