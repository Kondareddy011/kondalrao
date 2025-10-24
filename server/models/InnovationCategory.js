const mongoose = require('mongoose');

const innovationCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  count: { type: Number, required: true, default: 0 },
  icon: { type: String, required: true }, // Store icon name as string
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
innovationCategorySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('InnovationCategory', innovationCategorySchema);
