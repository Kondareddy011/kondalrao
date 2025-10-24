const mongoose = require('mongoose');

const technologySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  benefits: [{ type: String, required: true }],
  implementation: { type: String, required: true },
  cost: { type: String, required: true },
  timeline: { type: String, required: true },
  icon: { type: String, required: true }, // Store icon name as string
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
technologySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Technology', technologySchema);
