const express = require('express');
const router = express.Router();
const Innovation = require('../models/Innovation');
const InnovationCategory = require('../models/InnovationCategory');

// Get all innovations
router.get('/', async (req, res) => {
  try {
    const innovations = await Innovation.find().sort({ createdAt: -1 });
    res.json(innovations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching innovations', error: error.message });
  }
});

// Get a single innovation by ID
router.get('/:id', async (req, res) => {
  try {
    const innovation = await Innovation.findById(req.params.id);
    if (!innovation) {
      return res.status(404).json({ message: 'Innovation not found' });
    }
    res.json(innovation);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching innovation', error: error.message });
  }
});

// Create a new innovation
router.post('/', async (req, res) => {
  try {
    const innovation = new Innovation(req.body);
    await innovation.save();
    res.status(201).json(innovation);
  } catch (error) {
    res.status(400).json({ message: 'Error creating innovation', error: error.message });
  }
});

// Update an innovation
router.put('/:id', async (req, res) => {
  try {
    const innovation = await Innovation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!innovation) {
      return res.status(404).json({ message: 'Innovation not found' });
    }
    res.json(innovation);
  } catch (error) {
    res.status(400).json({ message: 'Error updating innovation', error: error.message });
  }
});

// Delete an innovation
router.delete('/:id', async (req, res) => {
  try {
    const innovation = await Innovation.findByIdAndDelete(req.params.id);
    if (!innovation) {
      return res.status(404).json({ message: 'Innovation not found' });
    }
    res.json({ message: 'Innovation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting innovation', error: error.message });
  }
});

// Get innovations by category
router.get('/category/:category', async (req, res) => {
  try {
    const innovations = await Innovation.find({ category: req.params.category }).sort({ createdAt: -1 });
    res.json(innovations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching innovations by category', error: error.message });
  }
});

// Innovation Categories routes
// Get all innovation categories
router.get('/categories/all', async (req, res) => {
  try {
    const categories = await InnovationCategory.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching innovation categories', error: error.message });
  }
});

// Get a single innovation category by ID
router.get('/categories/:id', async (req, res) => {
  try {
    const category = await InnovationCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Innovation category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching innovation category', error: error.message });
  }
});

// Create a new innovation category
router.post('/categories', async (req, res) => {
  try {
    const category = new InnovationCategory(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: 'Error creating innovation category', error: error.message });
  }
});

// Update an innovation category
router.put('/categories/:id', async (req, res) => {
  try {
    const category = await InnovationCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!category) {
      return res.status(404).json({ message: 'Innovation category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(400).json({ message: 'Error updating innovation category', error: error.message });
  }
});

// Delete an innovation category
router.delete('/categories/:id', async (req, res) => {
  try {
    const category = await InnovationCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Innovation category not found' });
    }
    res.json({ message: 'Innovation category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting innovation category', error: error.message });
  }
});

module.exports = router;
