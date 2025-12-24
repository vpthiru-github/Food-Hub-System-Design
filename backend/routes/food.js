const express = require('express');
const foodController = require('../controllers/foodController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, foodController.createFood);
router.get('/', foodController.getFoods);
router.get('/search', foodController.searchFoods);
router.get('/:id', foodController.getFoodById);
router.get('/restaurant/:restaurantId', foodController.getFoodsByRestaurant);
router.get('/category/:category', foodController.getFoodsByCategory);
router.put('/:id', auth, foodController.updateFood);
router.delete('/:id', auth, foodController.deleteFood);
router.post('/:id/review', auth, foodController.addFoodReview);

module.exports = router;
