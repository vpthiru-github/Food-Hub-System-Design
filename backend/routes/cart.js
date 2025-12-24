const express = require('express');
const cartController = require('../controllers/cartController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, cartController.getCart);
router.post('/add', auth, cartController.addToCart);
router.delete('/:foodId', auth, cartController.removeFromCart);
router.put('/update', auth, cartController.updateCartItem);
router.delete('/', auth, cartController.clearCart);

module.exports = router;
