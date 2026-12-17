
const express = require('express');
const Activity = require('../models/Activity');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// GET all activities
router.get('/', protect, async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD activity
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, type, location, date, quantity } = req.body;

    if (!name || !type || !location || !date || quantity === undefined) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({ message: 'Quantity must be a positive whole number' });
    }

    const activity = new Activity({
      name,
      type,
      location,
      date,
      quantity
    });

    const savedActivity = await activity.save();
    res.status(201).json(savedActivity);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE activity
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { name, type, location, date, quantity } = req.body;

    if (!name || !type || !location || !date || quantity === undefined) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({ message: 'Quantity must be a positive whole number' });
    }

    const activity = await Activity.findByIdAndUpdate(
      req.params.id,
      { name, type, location, date, quantity },
      { new: true, runValidators: true }
    );

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    res.json(activity);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE activity
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    res.json({ message: 'Activity deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
