const mongoose = require('mongoose');

const resourceCategorySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  count: { type: Number, required: true, default: 0 },
  icon: { type: String, required: true }, // Store icon name as string
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  type: { type: String, required: true },
  description: { type: String, required: true },
  author: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 5 },
  downloads: { type: Number, required: true, default: 0 },
  duration: { type: String, required: true },
  tags: [{ type: String, required: true }],
  image: { type: String, required: true },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const upcomingEventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  type: { type: String, required: true },
  speaker: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
resourceCategorySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

resourceSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

upcomingEventSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = {
  ResourceCategory: mongoose.model('ResourceCategory', resourceCategorySchema),
  Resource: mongoose.model('Resource', resourceSchema),
  UpcomingEvent: mongoose.model('UpcomingEvent', upcomingEventSchema)
};
