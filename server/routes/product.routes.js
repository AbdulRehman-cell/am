const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products - List all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().lean();
    res.json(products);
  } catch (err) {
    console.error('GET /api/products', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/products/:id - Get product by id
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid product id' });
    }
    const product = await Product.findById(id).lean();
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    console.error('GET /api/products/:id', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/products - Create new product
router.post('/', async (req, res) => {
  try {
    const { name, description, price, imageUrl } = req.body;
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Name is required and must be a string' });
    }
    if (typeof description !== 'string') {
      return res.status(400).json({ error: 'Description must be a string' });
    }
    if (typeof price !== 'number' || isNaN(price) || price < 0) {
      return res.status(400).json({ error: 'Price is required and must be a non-negative number' });
    }
    if (typeof imageUrl !== 'string') {
      return res.status(400).json({ error: 'ImageUrl must be a string' });
    }
    const newProduct = new Product({
      name: name.trim(),
      description: description.trim(),
      price,
      imageUrl: imageUrl.trim()
    });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    console.error('POST /api/products', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/products/:id - Update product by id
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid product id' });
    }
    const { name, description, price, imageUrl } = req.body;
    const update = {};

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ error: 'Name must be a non-empty string' });
      }
      update.name = name.trim();
    }
    if (description !== undefined) {
      if (typeof description !== 'string') {
        return res.status(400).json({ error: 'Description must be a string' });
      }
      update.description = description.trim();
    }
    if (price !== undefined) {
      if (typeof price !== 'number' || isNaN(price) || price < 0) {
        return res.status(400).json({ error: 'Price must be a non-negative number' });
      }
      update.price = price;
    }
    if (imageUrl !== undefined) {
      if (typeof imageUrl !== 'string') {
        return res.status(400).json({ error: 'ImageUrl must be a string' });
      }
      update.imageUrl = imageUrl.trim();
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(updatedProduct);
  } catch (err) {
    console.error('PUT /api/products/:id', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/products/:id - Delete product by id
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid product id' });
    }
    const deleted = await Product.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error('DELETE /api/products/:id', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;