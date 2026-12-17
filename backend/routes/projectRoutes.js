
const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET: Get all projects
router.get('/', protect, async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Add a project
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, location, target, planted } = req.body;

    if (!name || !location || target === undefined || planted === undefined) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (
      !Number.isInteger(Number(target)) ||
      !Number.isInteger(Number(planted)) ||
      Number(target) < 1 ||
      Number(planted) < 0 ||
      Number(planted) > Number(target)
    ) {
      return res.status(400).json({ message: 'Invalid target or planted value' });
    }

    const project = await Project.create({
      name,
      location,
      target: Number(target),
      planted: Number(planted),
      status: Number(planted) >= Number(target) ? 'Completed' : 'Active'
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT: Update a project
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { name, location, target, planted } = req.body;

    if (
      !name?.trim() ||
      !location?.trim() ||
      !Number.isInteger(Number(target)) ||
      !Number.isInteger(Number(planted)) ||
      Number(target) < 1 ||
      Number(planted) < 0 ||
      Number(planted) > Number(target)
    ) {
      return res.status(400).json({ message: 'Invalid project details' });
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      {
        name,
        location,
        target: Number(target),
        planted: Number(planted),
        status: Number(planted) >= Number(target) ? 'Completed' : 'Active'
      },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Delete a project
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
