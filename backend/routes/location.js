const express = require('express');
const locationController = require('../controllers/locationController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, locationController.createLocation);
router.get('/', auth, locationController.getLocations);
router.get('/:id', auth, locationController.getLocationById);
router.put('/:id', auth, locationController.updateLocation);
router.delete('/:id', auth, locationController.deleteLocation);
router.put('/:id/default', auth, locationController.setDefaultLocation);

module.exports = router;
