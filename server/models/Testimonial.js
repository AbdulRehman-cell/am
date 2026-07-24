const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    author: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },
    avatarUrl: {
      type: String,
      required: true,
      trim: true,
      match: /^https?:\/\/.+/,
      default: 'https://i.pravatar.cc/300?img=1',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);