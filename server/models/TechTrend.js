const mongoose = require('mongoose');

const techTrendSchema = new mongoose.Schema({
  trend: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  impact: { type: String, enum: ['High', 'Medium', 'Low'], required: true },
  timeline: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
techTrendSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('TechTrend', techTrendSchema);
