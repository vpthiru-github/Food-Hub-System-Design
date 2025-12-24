const express = require('express');
const restaurantController = require('../controllers/restaurantController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, restaurantController.createRestaurant);
router.get('/', restaurantController.getRestaurants);
router.get('/:id', restaurantController.getRestaurantById);
router.put('/:id', auth, restaurantController.updateRestaurant);
router.delete('/:id', auth, restaurantController.deleteRestaurant);
router.get('/city/:city', restaurantController.getRestaurantsByCity);

module.exports = router;
