const mongoose = require('mongoose');

const innovationSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  impact: { type: String, enum: ['High', 'Medium', 'Low'], required: true },
  category: { type: String, required: true },
  benefits: [{ type: String, required: true }],
  successMetrics: {
    yield: { type: String },
    water: { type: String },
    space: { type: String },
    profit: { type: String },
    accuracy: { type: String },
    cost: { type: String },
    time: { type: String },
    coverage: { type: String },
    efficiency: { type: String },
    speed: { type: String },
    quality: { type: String },
    labor: { type: String },
    energy: { type: String },
    fertility: { type: String },
    carbon: { type: String },
    maintenance: { type: String },
    lifespan: { type: String }
  },
  implementation: { type: String, required: true },
  image: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
innovationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Innovation', innovationSchema);
