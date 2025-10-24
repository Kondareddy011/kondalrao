const express = require('express');
const router = express.Router();
const Technology = require('../models/Technology');
const TechTrend = require('../models/TechTrend');

// Get all technologies
router.get('/', async (req, res) => {
  try {
    const technologies = await Technology.find().sort({ createdAt: -1 });
    res.json(technologies);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching technologies', error: error.message });
  }
});

// Get a single technology by ID
router.get('/:id', async (req, res) => {
  try {
    const technology = await Technology.findById(req.params.id);
    if (!technology) {
      return res.status(404).json({ message: 'Technology not found' });
    }
    res.json(technology);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching technology', error: error.message });
  }
});

// Create a new technology
router.post('/', async (req, res) => {
  try {
    const technology = new Technology(req.body);
    await technology.save();
    res.status(201).json(technology);
  } catch (error) {
    res.status(400).json({ message: 'Error creating technology', error: error.message });
  }
});

// Update a technology
router.put('/:id', async (req, res) => {
  try {
    const technology = await Technology.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!technology) {
      return res.status(404).json({ message: 'Technology not found' });
    }
    res.json(technology);
  } catch (error) {
    res.status(400).json({ message: 'Error updating technology', error: error.message });
  }
});

// Delete a technology
router.delete('/:id', async (req, res) => {
  try {
    const technology = await Technology.findByIdAndDelete(req.params.id);
    if (!technology) {
      return res.status(404).json({ message: 'Technology not found' });
    }
    res.json({ message: 'Technology deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting technology', error: error.message });
  }
});

// Tech Trends routes
// Get all tech trends
router.get('/trends/all', async (req, res) => {
  try {
    const trends = await TechTrend.find().sort({ createdAt: -1 });
    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tech trends', error: error.message });
  }
});

// Get a single tech trend by ID
router.get('/trends/:id', async (req, res) => {
  try {
    const trend = await TechTrend.findById(req.params.id);
    if (!trend) {
      return res.status(404).json({ message: 'Tech trend not found' });
    }
    res.json(trend);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tech trend', error: error.message });
  }
});

// Create a new tech trend
router.post('/trends', async (req, res) => {
  try {
    const trend = new TechTrend(req.body);
    await trend.save();
    res.status(201).json(trend);
  } catch (error) {
    res.status(400).json({ message: 'Error creating tech trend', error: error.message });
  }
});

// Update a tech trend
router.put('/trends/:id', async (req, res) => {
  try {
    const trend = await TechTrend.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!trend) {
      return res.status(404).json({ message: 'Tech trend not found' });
    }
    res.json(trend);
  } catch (error) {
    res.status(400).json({ message: 'Error updating tech trend', error: error.message });
  }
});

// Delete a tech trend
router.delete('/trends/:id', async (req, res) => {
  try {
    const trend = await TechTrend.findByIdAndDelete(req.params.id);
    if (!trend) {
      return res.status(404).json({ message: 'Tech trend not found' });
    }
    res.json({ message: 'Tech trend deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting tech trend', error: error.message });
  }
});

module.exports = router;
