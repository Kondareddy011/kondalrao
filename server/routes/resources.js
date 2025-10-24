const express = require('express');
const router = express.Router();
const { ResourceCategory, Resource, UpcomingEvent } = require('../models/Resource');

// Resource Categories routes
// Get all resource categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await ResourceCategory.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resource categories', error: error.message });
  }
});

// Get a single resource category by ID
router.get('/categories/:id', async (req, res) => {
  try {
    const category = await ResourceCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Resource category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resource category', error: error.message });
  }
});

// Create a new resource category
router.post('/categories', async (req, res) => {
  try {
    const category = new ResourceCategory(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: 'Error creating resource category', error: error.message });
  }
});

// Update a resource category
router.put('/categories/:id', async (req, res) => {
  try {
    const category = await ResourceCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!category) {
      return res.status(404).json({ message: 'Resource category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(400).json({ message: 'Error updating resource category', error: error.message });
  }
});

// Delete a resource category
router.delete('/categories/:id', async (req, res) => {
  try {
    const category = await ResourceCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Resource category not found' });
    }
    res.json({ message: 'Resource category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting resource category', error: error.message });
  }
});

// Resources routes
// Get all resources with optional filtering
router.get('/', async (req, res) => {
  try {
    const { category, search, featured } = req.query;
    let query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    if (featured === 'true') {
      query.featured = true;
    }

    const resources = await Resource.find(query).sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resources', error: error.message });
  }
});

// Get a single resource by ID
router.get('/:id', async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resource', error: error.message });
  }
});

// Create a new resource
router.post('/', async (req, res) => {
  try {
    const resource = new Resource(req.body);
    await resource.save();
    res.status(201).json(resource);
  } catch (error) {
    res.status(400).json({ message: 'Error creating resource', error: error.message });
  }
});

// Update a resource
router.put('/:id', async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json(resource);
  } catch (error) {
    res.status(400).json({ message: 'Error updating resource', error: error.message });
  }
});

// Delete a resource
router.delete('/:id', async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting resource', error: error.message });
  }
});

// Increment download count for a resource
router.post('/:id/download', async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloads: 1 } },
      { new: true }
    );
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Error updating download count', error: error.message });
  }
});

// Get resources by category
router.get('/category/:category', async (req, res) => {
  try {
    const resources = await Resource.find({ category: req.params.category }).sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resources by category', error: error.message });
  }
});

// Upcoming Events routes
// Get all upcoming events
router.get('/events/all', async (req, res) => {
  try {
    const events = await UpcomingEvent.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching upcoming events', error: error.message });
  }
});

// Get a single upcoming event by ID
router.get('/events/:id', async (req, res) => {
  try {
    const event = await UpcomingEvent.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Upcoming event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching upcoming event', error: error.message });
  }
});

// Create a new upcoming event
router.post('/events', async (req, res) => {
  try {
    const event = new UpcomingEvent(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: 'Error creating upcoming event', error: error.message });
  }
});

// Update an upcoming event
router.put('/events/:id', async (req, res) => {
  try {
    const event = await UpcomingEvent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!event) {
      return res.status(404).json({ message: 'Upcoming event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(400).json({ message: 'Error updating upcoming event', error: error.message });
  }
});

// Delete an upcoming event
router.delete('/events/:id', async (req, res) => {
  try {
    const event = await UpcomingEvent.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Upcoming event not found' });
    }
    res.json({ message: 'Upcoming event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting upcoming event', error: error.message });
  }
});

module.exports = router;
