
const express = require('express');
const Team = require('../models/Team');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// GET all team members
router.get('/', protect, async (req, res) => {
  try {
    const members = await Team.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD team member
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, role, email } = req.body;

    if (!name || !role || !email) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const member = new Team({ name, role, email });
    const savedMember = await member.save();

    res.status(201).json(savedMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE team member
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { name, role, email } = req.body;

    if (!name || !role || !email) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const member = await Team.findByIdAndUpdate(
      req.params.id,
      { name, role, email },
      { new: true, runValidators: true }
    );

    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }

    res.json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE team member
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const member = await Team.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }

    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
