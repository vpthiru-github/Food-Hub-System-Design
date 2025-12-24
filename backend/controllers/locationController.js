const Location = require('../models/Location');

exports.createLocation = async (req, res) => {
  try {
    const { label, street, city, state, zipCode, coordinates, isDefault } = req.body;

    const location = new Location({
      userId: req.user.userId,
      label,
      street,
      city,
      state,
      zipCode,
      coordinates,
      isDefault
    });

    await location.save();
    res.status(201).json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLocations = async (req, res) => {
  try {
    const locations = await Location.find({ userId: req.user.userId });
    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLocationById = async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }
    res.json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateLocation = async (req, res) => {
  try {
    let location = await Location.findById(req.params.id);
    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    if (location.userId.toString() !== req.user.userId) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    location = await Location.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteLocation = async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    if (location.userId.toString() !== req.user.userId) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Location.findByIdAndRemove(req.params.id);
    res.json({ message: 'Location deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.setDefaultLocation = async (req, res) => {
  try {
    await Location.updateMany({ userId: req.user.userId }, { isDefault: false });
    
    const location = await Location.findByIdAndUpdate(
      req.params.id,
      { isDefault: true },
      { new: true }
    );

    res.json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
