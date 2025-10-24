const express = require('express');
const router = express.Router();
const { ProductCategory, StepByStepGuide, ProductGuideResource } = require('../models/ProductGuide');

// Product Categories routes
// Get all product categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await ProductCategory.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product categories', error: error.message });
  }
});

// Get a single product category by ID
router.get('/categories/:id', async (req, res) => {
  try {
    const category = await ProductCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Product category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product category', error: error.message });
  }
});

// Create a new product category
router.post('/categories', async (req, res) => {
  try {
    const category = new ProductCategory(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: 'Error creating product category', error: error.message });
  }
});

// Update a product category
router.put('/categories/:id', async (req, res) => {
  try {
    const category = await ProductCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!category) {
      return res.status(404).json({ message: 'Product category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(400).json({ message: 'Error updating product category', error: error.message });
  }
});

// Delete a product category
router.delete('/categories/:id', async (req, res) => {
  try {
    const category = await ProductCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Product category not found' });
    }
    res.json({ message: 'Product category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product category', error: error.message });
  }
});

// Step-by-Step Guides routes
// Get all step-by-step guides
router.get('/guides', async (req, res) => {
  try {
    const guides = await StepByStepGuide.find().sort({ createdAt: -1 });
    res.json(guides);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching step-by-step guides', error: error.message });
  }
});

// Get a single step-by-step guide by ID
router.get('/guides/:id', async (req, res) => {
  try {
    const guide = await StepByStepGuide.findById(req.params.id);
    if (!guide) {
      return res.status(404).json({ message: 'Step-by-step guide not found' });
    }
    res.json(guide);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching step-by-step guide', error: error.message });
  }
});

// Create a new step-by-step guide
router.post('/guides', async (req, res) => {
  try {
    const guide = new StepByStepGuide(req.body);
    await guide.save();
    res.status(201).json(guide);
  } catch (error) {
    res.status(400).json({ message: 'Error creating step-by-step guide', error: error.message });
  }
});

// Update a step-by-step guide
router.put('/guides/:id', async (req, res) => {
  try {
    const guide = await StepByStepGuide.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!guide) {
      return res.status(404).json({ message: 'Step-by-step guide not found' });
    }
    res.json(guide);
  } catch (error) {
    res.status(400).json({ message: 'Error updating step-by-step guide', error: error.message });
  }
});

// Delete a step-by-step guide
router.delete('/guides/:id', async (req, res) => {
  try {
    const guide = await StepByStepGuide.findByIdAndDelete(req.params.id);
    if (!guide) {
      return res.status(404).json({ message: 'Step-by-step guide not found' });
    }
    res.json({ message: 'Step-by-step guide deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting step-by-step guide', error: error.message });
  }
});

// Get guides by category
router.get('/guides/category/:category', async (req, res) => {
  try {
    const guides = await StepByStepGuide.find({ category: req.params.category }).sort({ createdAt: -1 });
    res.json(guides);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching guides by category', error: error.message });
  }
});

// Product Guide Resources routes
// Get all product guide resources
router.get('/resources', async (req, res) => {
  try {
    const resources = await ProductGuideResource.find().sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product guide resources', error: error.message });
  }
});

// Get a single product guide resource by ID
router.get('/resources/:id', async (req, res) => {
  try {
    const resource = await ProductGuideResource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Product guide resource not found' });
    }
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product guide resource', error: error.message });
  }
});

// Create a new product guide resource
router.post('/resources', async (req, res) => {
  try {
    const resource = new ProductGuideResource(req.body);
    await resource.save();
    res.status(201).json(resource);
  } catch (error) {
    res.status(400).json({ message: 'Error creating product guide resource', error: error.message });
  }
});

// Update a product guide resource
router.put('/resources/:id', async (req, res) => {
  try {
    const resource = await ProductGuideResource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!resource) {
      return res.status(404).json({ message: 'Product guide resource not found' });
    }
    res.json(resource);
  } catch (error) {
    res.status(400).json({ message: 'Error updating product guide resource', error: error.message });
  }
});

// Delete a product guide resource
router.delete('/resources/:id', async (req, res) => {
  try {
    const resource = await ProductGuideResource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Product guide resource not found' });
    }
    res.json({ message: 'Product guide resource deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product guide resource', error: error.message });
  }
});

module.exports = router;
