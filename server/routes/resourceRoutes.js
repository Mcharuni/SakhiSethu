const express = require('express');
const mongoose = require('mongoose');
const Resource = require('../models/Resource');
const { protectAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const pickResourceFields = (body) => ({
  title: typeof body.title === 'string' ? body.title.trim() : '',
  category: body.category,
  description: typeof body.description === 'string' ? body.description.trim() : '',
  contactNumber: typeof body.contactNumber === 'string' ? body.contactNumber.trim() : '',
  websiteLink: typeof body.websiteLink === 'string' ? body.websiteLink.trim() : ''
});

const formatValidationError = (error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return messages.join('. ');
  }
  return error.message || 'Invalid resource data';
};

// GET /api/resources — Public: list resources with optional category filter, title search, and sorting
router.get('/', async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search && search.trim()) {
      const safeSearch = escapeRegex(search.trim());
      query.$or = [
        { title: { $regex: safeSearch, $options: 'i' } },
        { description: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    const sortOption = sort === 'az' ? { title: 1 } : { dateAdded: -1, createdAt: -1 };
    const resources = await Resource.find(query).sort(sortOption);
    res.json(resources);
  } catch (error) {
    console.error('Fetch resources error:', error.message);
    res.status(500).json({ message: 'Failed to fetch resources' });
  }
});

// GET /api/resources/:id — Public: get a single resource by ID
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid resource ID format' });
    }
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json(resource);
  } catch (error) {
    console.error('Fetch resource details error:', error.message);
    res.status(500).json({ message: 'Failed to fetch resource details' });
  }
});

// POST /api/resources — Admin only: create a new resource
router.post('/', protectAdmin, async (req, res) => {
  try {
    const payload = pickResourceFields(req.body);
    const saved = await new Resource(payload).save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: formatValidationError(error) });
  }
});

// PUT /api/resources/:id — Admin only: update an existing resource
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid resource ID format' });
    }
    const payload = pickResourceFields(req.body);
    const updated = await Resource.findByIdAndUpdate(
      req.params.id,
      payload,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: formatValidationError(error) });
  }
});

// DELETE /api/resources/:id — Admin only: remove a resource
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid resource ID format' });
    }
    const deleted = await Resource.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json({ message: 'Resource deleted successfully', id: req.params.id });
  } catch (error) {
    console.error('Delete resource error:', error.message);
    res.status(500).json({ message: 'Failed to delete resource' });
  }
});

module.exports = router;
