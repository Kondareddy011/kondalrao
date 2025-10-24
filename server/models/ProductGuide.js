const mongoose = require('mongoose');

const productCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  time: { type: String, required: true },
  cost: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true }, // Store icon name as string
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const stepSchema = new mongoose.Schema({
  step: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  tips: { type: String, required: true }
});

const stepByStepGuideSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  time: { type: String, required: true },
  materials: [{ type: String, required: true }],
  steps: [stepSchema],
  benefits: [{ type: String, required: true }],
  costBreakdown: {
    materials: { type: String, required: true },
    equipment: { type: String, required: true },
    labor: { type: String, required: true },
    total: { type: String, required: true }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const productGuideResourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  type: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true }, // Store icon name as string
  download: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
productCategorySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

stepByStepGuideSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

productGuideResourceSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = {
  ProductCategory: mongoose.model('ProductCategory', productCategorySchema),
  StepByStepGuide: mongoose.model('StepByStepGuide', stepByStepGuideSchema),
  ProductGuideResource: mongoose.model('ProductGuideResource', productGuideResourceSchema)
};
