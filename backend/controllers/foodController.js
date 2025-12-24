const Food = require('../models/Food');

exports.createFood = async (req, res) => {
  try {
    const { name, restaurant, description, category, price, isVegetarian, isSpicy } = req.body;

    const food = new Food({
      name,
      restaurant,
      description,
      category,
      price,
      isVegetarian,
      isSpicy
    });

    await food.save();
    await food.populate('restaurant');
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFoods = async (req, res) => {
  try {
    const foods = await Food.find().populate('restaurant');
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate('restaurant');
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFoodsByRestaurant = async (req, res) => {
  try {
    const foods = await Food.find({ restaurant: req.params.restaurantId });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFoodsByCategory = async (req, res) => {
  try {
    const foods = await Food.find({ category: req.params.category });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateFood = async (req, res) => {
  try {
    let food = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndRemove(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json({ message: 'Food deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addFoodReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    let food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    food.reviews.push({
      user: req.user.userId,
      rating,
      comment
    });

    await food.save();
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchFoods = async (req, res) => {
  try {
    const { query } = req.query;
    const foods = await Food.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } }
      ]
    });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
