const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');

// GET /api/testimonials - List all testimonials
router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find();
    res.json(testimonials);
  } catch (err) {
    console.error('Failed to get testimonials:', err);
    res.status(500).json({ error: 'Server error fetching testimonials' });
  }
});

// GET /api/testimonials/:id - Get testimonial by ID
router.get('/:id', async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    res.json(testimonial);
  } catch (err) {
    console.error(`Failed to get testimonial ${req.params.id}:`, err);
    if (err.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid testimonial ID' });
    }
    res.status(500).json({ error: 'Server error fetching testimonial' });
  }
});

// POST /api/testimonials - Create new testimonial
router.post('/', async (req, res) => {
  try {
    const { author, content, avatarUrl } = req.body;

    if (typeof author !== 'string' || author.trim() === '') {
      return res.status(400).json({ error: 'Author is required and must be a non-empty string' });
    }
    if (typeof content !== 'string' || content.trim() === '') {
      return res.status(400).json({ error: 'Content is required and must be a non-empty string' });
    }
    if (avatarUrl !== undefined && typeof avatarUrl !== 'string') {
      return res.status(400).json({ error: 'Avatar URL must be a string' });
    }

    const testimonial = new Testimonial({
      author: author.trim(),
      content: content.trim(),
      avatarUrl: avatarUrl ? avatarUrl.trim() : ''
    });

    const savedTestimonial = await testimonial.save();
    res.status(201).json(savedTestimonial);
  } catch (err) {
    console.error('Failed to create testimonial:', err);
    res.status(500).json({ error: 'Server error creating testimonial' });
  }
});

// PUT /api/testimonials/:id - Update testimonial by ID
router.put('/:id', async (req, res) => {
  try {
    const { author, content, avatarUrl } = req.body;

    const updateData = {};

    if (author !== undefined) {
      if (typeof author !== 'string' || author.trim() === '') {
        return res.status(400).json({ error: 'Author must be a non-empty string' });
      }
      updateData.author = author.trim();
    }
    if (content !== undefined) {
      if (typeof content !== 'string' || content.trim() === '') {
        return res.status(400).json({ error: 'Content must be a non-empty string' });
      }
      updateData.content = content.trim();
    }
    if (avatarUrl !== undefined) {
      if (typeof avatarUrl !== 'string') {
        return res.status(400).json({ error: 'Avatar URL must be a string' });
      }
      updateData.avatarUrl = avatarUrl.trim();
    }

    const updatedTestimonial = await Testimonial.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!updatedTestimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    res.json(updatedTestimonial);
  } catch (err) {
    console.error(`Failed to update testimonial ${req.params.id}:`, err);
    if (err.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid testimonial ID' });
    }
    res.status(500).json({ error: 'Server error updating testimonial' });
  }
});

// DELETE /api/testimonials/:id - Delete testimonial by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedTestimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deletedTestimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    res.json({ message: 'Testimonial deleted' });
  } catch (err) {
    console.error(`Failed to delete testimonial ${req.params.id}:`, err);
    if (err.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid testimonial ID' });
    }
    res.status(500).json({ error: 'Server error deleting testimonial' });
  }
});

module.exports = router;