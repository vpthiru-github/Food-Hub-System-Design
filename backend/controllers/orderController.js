const Order = require('../models/Order');
const Cart = require('../models/Cart');

function generateOrderId() {
  return 'ORD' + Date.now() + Math.random().toString(36).substr(2, 9);
}

exports.createOrder = async (req, res) => {
  try {
    const { restaurant, deliveryAddress, paymentMethod, specialInstructions } = req.body;
    
    console.log('Order request:', { restaurant, deliveryAddress, paymentMethod, userId: req.user.userId });
    
    const cart = await Cart.findOne({ user: req.user.userId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let subtotal = 0;
    cart.items.forEach(item => {
      subtotal += item.price * item.quantity;
    });

    const deliveryCharge = 50;
    const tax = Math.round((subtotal * 5) / 100);
    const total = subtotal + deliveryCharge + tax;

    const order = new Order({
      orderId: generateOrderId(),
      customer: req.user.userId,
      restaurant,
      items: cart.items,
      deliveryAddress,
      subtotal,
      deliveryCharge,
      tax,
      total,
      paymentMethod,
      specialInstructions,
      estimatedDeliveryTime: new Date(Date.now() + 30 * 60000)
    });

    await order.save();
    
    await Cart.deleteOne({ user: req.user.userId });

    await order.populate('customer restaurant items.food');
    res.status(201).json(order);
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.userId })
      .populate('restaurant items.food')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer restaurant items.food deliveryPersonId');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status === 'delivered' || order.status === 'out_for_delivery') {
      return res.status(400).json({ message: 'Cannot cancel this order' });
    }

    order.status = 'cancelled';
    order.paymentStatus = 'failed';
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRestaurantOrders = async (req, res) => {
  try {
    const orders = await Order.find({ restaurant: req.params.restaurantId })
      .populate('customer items.food')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
